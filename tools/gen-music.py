#!/usr/bin/env python3
"""QUẬN 444 – trình tạo nhạc nền gốc (procedural, không dùng sample bên ngoài).

Tạo 4 vòng lặp instrumental (không lời, không giọng nói) cho game:
  hq-ca-phe-4-gio-sang.mp3   lo-fi boom-bap cho Trụ sở / bảng hợp đồng
  mai-ton-uot.mp3            trap nửa nhịp, mưa trên mái tôn (Khu A, bài thay phiên)
  ong-thep-b3.mp3            industrial kim loại, nhỏ giọt (Cống B3, bài thay phiên)
  mom-cong-thuc-giac.mp3     nhạc đánh trùm khi Mồm Cống thức giấc

Chạy: python3 tools/gen-music.py dist/assets   (cần numpy + ffmpeg)
Kết quả có tính tất định (seed cố định), nên chạy lại cho ra cùng bài.
"""
import os, subprocess, sys
import numpy as np

SR = 32000


def note(n):  # MIDI -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)


class Track:
    def __init__(self, bpm, bars, seed):
        self.bpm, self.bars = bpm, bars
        self.beat = 60 / bpm
        self.len = int(round(bars * 4 * self.beat * SR))
        self.L = np.zeros(self.len + SR * 4)
        self.R = np.zeros(self.len + SR * 4)
        self.rng = np.random.default_rng(seed)

    def t(self, bar, beat):
        return (bar * 4 + beat) * self.beat

    def add(self, sig, start, pan=0.0, gain=1.0):
        i = int(start * SR)
        if i < 0 or i >= self.len:
            return
        sig = sig * gain
        n = min(len(sig), len(self.L) - i)
        self.L[i:i + n] += sig[:n] * np.sqrt(0.5 * (1 - pan))
        self.R[i:i + n] += sig[:n] * np.sqrt(0.5 * (1 + pan))

    def render(self):
        # gói phần đuôi vào đầu bài để vòng lặp liền mạch
        L, R = self.L[:self.len].copy(), self.R[:self.len].copy()
        tail = len(self.L) - self.len
        L[:tail] += self.L[self.len:]
        R[:tail] += self.R[self.len:]
        st = np.stack([L, R], 1)
        st = np.tanh(st * 1.1) / np.tanh(1.1)
        return st / (np.abs(st).max() + 1e-9) * 0.89


def env(n, a=0.005, d=0.2, s=0.0, r=0.0, dur=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    e = e * (s + (1 - s) * np.exp(-np.maximum(0, t - a) / max(d, 1e-4)))
    if dur is not None and r > 0:
        e = e * np.clip(1 - (t - dur) / r, 0, 1)
    return e


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):  # bộ lọc một cực đơn giản
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def lp_fast(x, cutoff):
    # lọc thông thấp bằng FFT (nhanh cho tín hiệu dài)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, len(x))


def hp_fast(x, cutoff):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (cutoff / np.maximum(f, 1)) ** 4)
    return np.fft.irfft(X, len(x))


# ---------- nhạc cụ ----------

def kick(f0=150, f1=45, dur=0.45, click=0.3):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t * 7)
    s[:80] += click * np.random.default_rng(1).standard_normal(80) * np.linspace(1, 0, 80)
    return s


def snare(rng, dur=0.25, tone=190, bright=6000, amt=0.8):
    n = int(dur * SR); t = np.arange(n) / SR
    nz = lp_fast(rng.standard_normal(n), bright) * np.exp(-t * 18) * amt
    return nz + np.sin(2 * np.pi * tone * t) * np.exp(-t * 30) * 0.5


def hat(rng, dur=0.05, open_=False):
    n = int((0.25 if open_ else dur) * SR); t = np.arange(n) / SR
    s = hp_fast(rng.standard_normal(n), 7000)
    return s * np.exp(-t * (12 if open_ else 70))


def ep(freq, dur, bright=1.0):  # piano điện kiểu FM
    n = int((dur + 0.6) * SR); t = np.arange(n) / SR
    mod = np.sin(2 * np.pi * freq * t) * 1.6 * bright * np.exp(-t * 3)
    s = np.sin(2 * np.pi * freq * t + mod) * env(n, 0.004, 1.4, 0.0, 0.25, dur)
    return s * (1 + 0.15 * np.sin(2 * np.pi * 4.5 * t))


def saw(freq, n, detune=0.0):
    t = np.arange(n) / SR
    s = 0
    for d in (-detune, 0, detune):
        p = (t * freq * (1 + d)) % 1.0
        s = s + (2 * p - 1)
    return s / 3


def pad(freq, dur, cutoff=1200):
    n = int((dur + 0.8) * SR)
    s = lp_fast(saw(freq, n, 0.006), cutoff)
    return s * env(n, 0.4, 9, 1.0, 0.8, dur)


def bau(f_start, f_end, dur, vib=5.5):
    """lead kiểu đàn bầu: sine trong, uốn cao độ trượt và rung."""
    n = int((dur + 0.4) * SR); t = np.arange(n) / SR
    glide = np.clip(t / (dur * 0.55), 0, 1)
    f = f_start * (f_end / f_start) ** glide
    f = f * (1 + 0.012 * np.sin(2 * np.pi * vib * t) * np.clip(t * 3, 0, 1))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    return s * env(n, 0.02, 1.2, 0.25, 0.3, dur)


def bass808(freq, dur, glide_to=None, drive=1.6):
    n = int((dur + 0.15) * SR); t = np.arange(n) / SR
    f = np.full(n, freq)
    if glide_to:
        k = np.clip((t - dur * 0.5) / (dur * 0.35), 0, 1)
        f = freq * (glide_to / freq) ** k
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.tanh(np.sin(ph) * drive) * env(n, 0.003, 2.5, 0.5, 0.12, dur)
    return s


def metal(rng, freq, dur=0.6):  # tiếng ống thép (FM bất hòa)
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * t + 3 * np.sin(2 * np.pi * freq * 1.414 * t) * np.exp(-t * 4))
    s += 0.5 * np.sin(2 * np.pi * freq * 2.76 * t)
    return s * np.exp(-t * 6)


def drip(freq):
    n = int(0.18 * SR); t = np.arange(n) / SR
    f = freq * (1 + 1.5 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 25)


def noise_bed(rng, n, cutoff, level):
    return lp_fast(rng.standard_normal(n), cutoff) * level


def crackle(rng, n, density=0.0015):
    s = np.zeros(n)
    idx = rng.random(n) < density / 8
    s[idx] = rng.standard_normal(idx.sum()) * 0.6
    return lp_fast(s, 5000)


# ---------- bài 1: lo-fi trụ sở ----------

def track_hq():
    T = Track(78, 16, 444)
    rng = T.rng
    # Am9 - Fmaj7 - Dm9 - E7(b9)
    prog = [[57, 60, 64, 67, 71], [53, 57, 60, 64], [50, 57, 60, 65, 64], [52, 56, 59, 62, 65]]
    roots = [45, 41, 38, 40]
    for bar in range(16):
        ch = prog[bar % 4]
        for k, nt in enumerate(ch):
            T.add(ep(note(nt), T.beat * 3.6, 0.8), T.t(bar, 0) + k * 0.012, pan=-0.3 + 0.15 * k, gain=0.10)
        T.add(bass808(note(roots[bar % 4]), T.beat * 1.6, drive=1.1), T.t(bar, 0), gain=0.38)
        T.add(bass808(note(roots[bar % 4] + 7), T.beat * 0.8, drive=1.1), T.t(bar, 2.5), gain=0.25)
        sw = 0.12  # swing
        for b in (0, 2.75):
            T.add(kick(110, 48, 0.4, 0.1), T.t(bar, b), gain=0.65)
        for b in (1, 3):
            T.add(snare(rng, 0.3, 180, 3500, 0.7), T.t(bar, b), gain=0.36)
        for e in range(8):
            off = (e // 2) + (0.5 + sw if e % 2 else 0)
            T.add(hat(rng), T.t(bar, off), pan=0.3, gain=0.10 if e % 2 else 0.14)
    # câu đàn bầu ở nửa sau
    mel = [(8, 0, 69, 72, 1.5), (8, 2, 72, 71, 1.2), (9, 0, 69, 69, 2.5), (10, 0, 65, 67, 1.5), (10, 2, 69, 67, 1.5),
           (11, 0, 64, 64, 3.0), (12, 0, 76, 74, 1.5), (12, 2, 72, 74, 1.5), (13, 0, 69, 72, 2.5), (14, 0, 67, 65, 1.5),
           (14, 2, 64, 62, 1.5), (15, 0, 64, 64, 3.2)]
    for bar, b, a, z, d in mel:
        T.add(bau(note(a), note(z), d * T.beat), T.t(bar, b), pan=0.15, gain=0.16)
    out = T.render()
    out += np.stack([crackle(rng, T.len), crackle(rng, T.len)], 1) * 0.5
    out += np.stack([noise_bed(rng, T.len, 900, 0.01)] * 2, 1)
    return out


# ---------- bài 2: trap mái tôn ----------

def track_trap():
    T = Track(140, 24, 4441)
    rng = T.rng
    roots = [48, 48, 44, 46]  # Cm - Cm - Ab - Bb
    bell = [[72, 75, 79, 75], [74, 75, 72, 70], [68, 72, 75, 72], [70, 74, 77, 74]]
    for bar in range(24):
        r = roots[(bar // 2) % 4] if bar % 2 == 0 else roots[(bar // 2) % 4]
        T.add(bass808(note(r - 12 + 12), T.beat * 2.5, glide_to=note(r - 12 + 12 + (3 if bar % 4 == 3 else 0))), T.t(bar, 0), gain=0.5)
        T.add(kick(160, 50, 0.35, 0.25), T.t(bar, 0), gain=0.7)
        if bar % 2:
            T.add(kick(160, 50, 0.35, 0.25), T.t(bar, 2.5), gain=0.55)
        T.add(snare(rng, 0.28, 210, 7000, 0.9), T.t(bar, 2), gain=0.42)
        # hi-hat lăn kiểu trap
        steps = 8 if bar % 4 != 3 else 12
        for s in range(steps):
            T.add(hat(rng, 0.035), T.t(bar, s * 4 / steps), pan=0.35, gain=0.09 + 0.03 * (s % 2 == 0))
        if bar % 4 == 3:
            for s in range(6):
                T.add(hat(rng, 0.03), T.t(bar, 3 + s / 6), pan=-0.3, gain=0.07)
        if bar >= 4:
            ph = bell[(bar // 2) % 4]
            for k, nt in enumerate(ph):
                T.add(ep(note(nt), T.beat * 0.4, 2.2), T.t(bar, k), pan=-0.25, gain=0.07)
        if bar % 8 == 0:
            T.add(pad(note(r + 12), T.beat * 15, 900), T.t(bar, 0), gain=0.06)
            T.add(pad(note(r + 19), T.beat * 15, 900), T.t(bar, 0), pan=0.4, gain=0.04)
        if bar in (12, 16, 20):
            T.add(bau(note(79), note(77), T.beat * 3), T.t(bar, 1), pan=0.2, gain=0.1)
    out = T.render()
    rain = hp_fast(rng.standard_normal(T.len), 2500) * 0.018
    out += np.stack([rain, np.roll(rain, 997)], 1)
    for _ in range(140):  # giọt mưa gõ mái tôn
        i = int(rng.random() * (T.len - 4000))
        d = drip(1800 + 1500 * rng.random()) * 0.05
        out[i:i + len(d), int(rng.random() * 2)] += d
    return out


# ---------- bài 3: ống thép B3 ----------

def track_b3():
    T = Track(100, 16, 4443)
    rng = T.rng
    for bar in range(16):
        for b in (0, 1.5, 2.5):
            T.add(kick(120, 40, 0.5, 0.35), T.t(bar, b), gain=0.62)
        T.add(metal(rng, 310 + 20 * (bar % 3), 0.5), T.t(bar, 1), pan=-0.4, gain=0.2)
        T.add(metal(rng, 233, 0.7), T.t(bar, 3), pan=0.4, gain=0.22)
        T.add(snare(rng, 0.2, 150, 2500, 1.0), T.t(bar, 3), gain=0.3)
        for s in range(16):
            if rng.random() < 0.55:
                T.add(hat(rng, 0.02), T.t(bar, s / 4), pan=rng.uniform(-0.6, 0.6), gain=0.06)
        # bass xung méo
        root = [36, 36, 39, 34][(bar // 4) % 4]
        for s in range(8):
            if s in (0, 3, 6, 7):
                n = int(T.beat * 0.45 * SR)
                sig = np.tanh(lp_fast(saw(note(root), n, 0.01), 500) * 3) * env(n, 0.003, 0.25)
                T.add(sig, T.t(bar, s / 2), gain=0.26)
        if bar % 4 == 0:
            T.add(pad(note(root + 24), T.beat * 15.5, 600), T.t(bar, 0), gain=0.07)
            T.add(pad(note(root + 30), T.beat * 15.5, 500), T.t(bar, 0), pan=0.5, gain=0.04)  # tritone u ám
    out = T.render()
    hum = np.sin(2 * np.pi * 50 * np.arange(T.len) / SR) * 0.02
    out += np.stack([hum, hum], 1)
    for _ in range(40):
        i = int(rng.random() * (T.len - 6000))
        d = drip(700 + 900 * rng.random()) * 0.12
        out[i:i + len(d), int(rng.random() * 2)] += d
    return out


# ---------- bài 4: trùm Mồm Cống ----------

def track_boss():
    T = Track(150, 24, 4444)
    rng = T.rng
    roots = [40, 40, 41, 38]  # E - E - F - D (phrygian căng thẳng)
    for bar in range(24):
        r = roots[(bar // 2) % 4]
        for b in (0, 0.75, 1.5, 2, 2.75, 3.5) if bar % 2 else (0, 1, 1.75, 2.5, 3):
            T.add(kick(170, 45, 0.3, 0.4), T.t(bar, b), gain=0.55)
        for b in (1, 3):
            T.add(snare(rng, 0.22, 230, 8000, 1.0), T.t(bar, b), gain=0.42)
        for s in range(16):
            T.add(hat(rng, 0.025), T.t(bar, s / 4), pan=0.3, gain=0.05 + 0.04 * (s % 4 == 2))
        for s in range(8):
            n = int(T.beat * 0.48 * SR)
            f = note(r + (12 if s in (3, 7) else 0))
            sig = np.tanh(lp_fast(saw(f, n, 0.012), 900) * 4) * env(n, 0.002, 0.3)
            T.add(sig, T.t(bar, s / 2), gain=0.2)
        if bar % 2 == 0 and bar >= 4:  # hợp âm "kèn" chặn
            for k, iv in enumerate((12, 13, 19)):
                n = int(T.beat * 0.6 * SR)
                sig = lp_fast(saw(note(r + iv + 12), n, 0.01), 2200) * env(n, 0.01, 0.4)
                T.add(sig, T.t(bar, 0), pan=-0.4 + 0.4 * k, gain=0.08)
                T.add(sig, T.t(bar, 1.5), pan=-0.4 + 0.4 * k, gain=0.06)
        if bar % 4 == 3:  # trống tom lăn
            for s in range(4):
                T.add(kick(220 - s * 30, 90 - s * 10, 0.25, 0.1), T.t(bar, 3 + s / 4), gain=0.35)
        if bar >= 12 and bar % 4 == 0:
            T.add(bau(note(r + 36), note(r + 37), T.beat * 3), T.t(bar, 0), gain=0.11)
    return T.render()


# chỉnh âm lượng để ngang hai bài gốc (~ -15 LUFS)
GAIN_DB = {'hq-ca-phe-4-gio-sang': -1.8, 'mai-ton-uot': -4.8, 'ong-thep-b3': 0.0, 'mom-cong-thuc-giac': -0.6}

TRACKS = {
    'hq-ca-phe-4-gio-sang': track_hq,
    'mai-ton-uot': track_trap,
    'ong-thep-b3': track_b3,
    'mom-cong-thuc-giac': track_boss,
}

if __name__ == '__main__':
    outdir = sys.argv[1] if len(sys.argv) > 1 else 'dist/assets'
    only = sys.argv[2:]
    for name, fn in TRACKS.items():
        if only and name not in only:
            continue
        audio = fn() * 10 ** (GAIN_DB.get(name, 0) / 20)
        pcm = (np.clip(audio, -1, 1) * 32767).astype('<i2').tobytes()
        path = os.path.join(outdir, name + '.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-',
                        '-ar', '24000', '-b:a', '96k', '-metadata', 'title=' + name,
                        '-metadata', 'artist=QUAN 444 procedural score', path], input=pcm, check=True)
        print(path, round(len(audio) / SR, 1), 's')
