// Private preview. From the approved 08 renderer in design coordinates 1600 × 900.
(function(){
 'use strict'
 function district(makeCanvas){
 const coordinates={"gearData":[[619.31,306.46,29.42,30.02,21,1],[650.12,323.84,13.08,14.22,12,0],[953.23,310.18,39.85,40.66,21,1],[994.96,333.72,17.72,19.26,12,0],[718,244,27.4,28.84,16,0],[885,240,21.94,23.1,16,0],[817,250,15.36,16.16,16,0],[782,277,27.09,28.52,16,0],[704,293,17.96,18.9,16,0],[915,285,24.31,25.59,16,0],[663,317,27.42,28.87,16,0],[913.82,361.13,20.46,22,15,0],[740.52,376.77,20.46,22,15,0],[667,327,21,21,16,0],[975,358,25,25,16,0],[726,315,13,13,16,0],[613,330,11,11,16,0],[349.4,529.92,16.24,17.28,16,0],[251.12,492.12,6.48,6.48,8,0],[1285.35,481.57,13.99,14.88,16,0],[1369.98,449.02,5.58,5.58,8,0],[1366.4,464.28,10.83,11.52,16,0],[1431.92,439.08,4.32,4.32,8,0],[523,363.24,12.74,12.74,10,0],[1093,353.84,15.34,15.34,10,0],[978,514.2,11.7,11.7,10,0],[493,554.52,10.27,10.27,10,0],[1311,512,9.75,9.75,10,0],[14,774,118,118,21,0],[121,828,56,56,16,0],[1586,808,118,118,21,0],[1479,862,56,56,16,0]],"lights":[[294.33,450.19,2.7,"ffb240"],[307.53,511.79,2.7,"ffb240"],[280.67,513.1,2.7,"ffb240"],[570.64,440.79,2.7,"ffb240"],[605.84,525.27,2.7,"ffb240"],[544.16,443.31,2.7,"ffb240"],[579.36,527.79,2.7,"ffb240"],[689.52,401,2.7,"ffb240"],[705.36,484.6,2.7,"ffb240"],[658.64,402.34,2.7,"ffb240"],[674.48,485.94,2.7,"ffb240"],[764.28,514.77,2.7,"ffb240"],[949.08,497.17,2.7,"ffb240"],[770.92,530.71,2.7,"ffb240"],[955.72,513.11,2.7,"ffb240"],[1039.89,385.37,2.7,"ffb240"],[1119.09,460.17,2.7,"ffb240"],[1094.11,466.21,2.7,"ffb240"],[1204.07,337.17,2.7,"ffb240"],[1220.79,424.29,2.7,"ffb240"],[1170.21,338.65,2.7,"ffb240"],[1186.93,425.77,2.7,"ffb240"],[1334.86,450.44,2.7,"ffb240"],[1361.14,361.85,2.7,"ffb240"],[519,195.76,2.1,"ff9e55"],[819,104.05,2.1,"ff9e55"],[919,123.14,2.1,"ff9e55"],[1019,123.95,2.1,"ff9e55"],[267,394.32,2.7,"ffb240"],[363,379.33,2.7,"ffb240"],[416,365.69,2.7,"ffb240"],[474,390.44,2.7,"ffb240"],[548,367.89,2.7,"ffb240"],[577,463.66,2.7,"ffb240"],[706,404.33,2.7,"ffb240"],[811,426.34,2.7,"ffb240"],[893,423.43,2.7,"ffb240"],[975,390.8,2.7,"ffb240"],[1079,357.65,2.7,"ffb240"],[1225,309.83,2.7,"ffb240"],[1327,351.97,2.7,"ffb240"],[381,508.85,2.7,"ffb240"],[461,530.76,2.7,"ffb240"],[540,566.9,2.7,"ffb240"],[720,526.22,2.7,"ffb240"],[800,540.13,2.7,"ffb240"],[1011,565.75,2.7,"ffb240"],[1235,476.58,2.7,"ffb240"],[1089,456.11,2.7,"ffb240"],[1386,470.37,2.7,"ffb240"],[1217,437.47,2.7,"ffb240"],[493.69,655.65,2.7,"ffb240"],[1160.4,625.64,2.7,"ffb240"],[1050.25,657.27,2.7,"ffb240"],[272.06,644.06,2.7,"ffb240"],[1398.64,569.44,2.7,"ffb240"],[1477.12,478.23,2.7,"ffb240"],[516.25,353.27,3,"ff881c"],[567.26,346.06,3,"ff881c"],[1282.15,308.4,3,"ff881c"],[1239.85,516.4,2.23,"ff8a37"],[1265.04,522.84,2.23,"ff8a37"],[577.31,604.77,2.23,"ff8a37"],[599.06,619.01,2.23,"ff8a37"],[688.03,484.32,2.23,"ff8a37"],[713.16,491.01,2.23,"ff8a37"],[187.92,389.01,2.23,"ff8a37"],[206.76,371.1,2.23,"ff8a37"]],"windows":[[1078.15,209.01,4.93,0.81,4.27,0],[1087.78,210.59,4.93,0.81,4.27,1],[1097.42,212.17,4.93,0.81,4.27,1],[1078.15,221.33,4.93,0.81,4.27,1],[1087.78,222.91,4.93,0.81,4.27,0],[1097.42,224.49,4.93,0.81,4.27,0],[1078.15,233.66,4.93,0.81,4.27,1],[1087.78,235.24,4.93,0.81,4.27,1],[1097.42,236.82,4.93,0.81,4.27,0],[1078.15,245.98,4.93,0.81,4.27,0],[1087.78,247.56,4.93,0.81,4.27,0],[1097.42,249.14,4.93,0.81,4.27,1],[1109.88,216.39,4.36,0.71,4.15,1],[1118.57,217.81,4.36,0.71,4.15,0],[1109.88,228.46,4.36,0.71,4.15,0],[1118.57,229.88,4.36,0.71,4.15,0],[1109.88,240.53,4.36,0.71,4.15,1],[1118.57,241.95,4.36,0.71,4.15,0],[1109.88,252.6,4.36,0.71,4.15,0],[1141.53,240.72,6.79,1.11,4.86,1],[1154.21,242.8,6.79,1.11,4.86,0],[1141.53,254.33,6.79,1.11,4.86,0],[1154.21,256.41,6.79,1.11,4.86,0],[1171.05,235.72,4.28,0.7,4.53,1],[1179.61,237.12,4.28,0.7,4.53,0],[1188.17,238.52,4.28,0.7,4.53,0],[1171.05,248.61,4.28,0.7,4.53,1],[1179.61,250.01,4.28,0.7,4.53,0],[1188.17,251.42,4.28,0.7,4.53,1],[1171.05,261.5,4.28,0.7,4.53,0],[1179.61,262.91,4.28,0.7,4.53,0],[1188.17,264.31,4.28,0.7,4.53,0],[1202.97,241.81,6.46,1.06,4.32,0],[1215.1,243.8,6.46,1.06,4.32,1],[1202.97,254.24,6.46,1.06,4.32,1],[1215.1,256.23,6.46,1.06,4.32,0],[1202.97,266.67,6.46,1.06,4.32,1],[1215.1,268.66,6.46,1.06,4.32,1],[1230.56,245.38,4.97,0.82,4.48,1],[1240.27,246.97,4.97,0.82,4.48,0],[1230.56,258.17,4.97,0.82,4.48,0],[1240.27,259.76,4.97,0.82,4.48,0],[1230.56,270.95,4.97,0.82,4.48,0],[1240.27,272.54,4.97,0.82,4.48,1],[1253.87,263.02,3.87,1.28,5.18,0],[1269.25,268.11,3.87,1.28,5.18,0],[1253.87,277.33,3.87,1.28,5.18,0],[1290.14,289,4.73,1.57,5.31,0],[1299.24,292.01,4.73,1.57,5.31,1],[1340.65,295.55,3.98,1.32,4.36,1],[1356.38,300.76,3.98,1.32,4.36,0],[1340.65,308.06,3.98,1.32,4.36,0],[1356.38,313.27,3.98,1.32,4.36,1],[1369.83,304.06,3.89,1.29,4.64,0],[1385.28,309.18,3.89,1.29,4.64,0],[1369.83,317.19,3.89,1.29,4.64,1],[1385.28,322.3,3.89,1.29,4.64,1],[1071.04,283.1,6.21,1.05,4.73,0],[1082.77,285.1,6.21,1.05,4.73,0],[1096.74,280.47,4.54,0.77,3.84,1],[1105.73,282,4.54,0.77,3.84,0],[1114.72,283.52,4.54,0.77,3.84,0],[1096.74,291.85,4.54,0.77,3.84,1],[1105.73,293.38,4.54,0.77,3.84,1],[1114.72,294.9,4.54,0.77,3.84,1],[1126.93,285.24,6.29,1.07,3.73,1],[1138.8,287.25,6.29,1.07,3.73,1],[1126.93,296.39,6.29,1.07,3.73,1],[1138.8,298.4,6.29,1.07,3.73,1],[1256.06,335.86,5.9,1.97,3.52,0],[1267.07,339.53,5.9,1.97,3.52,1],[1291.98,341.28,5.63,1.88,5.41,1],[1304.99,342.39,3.81,1.27,3.59,0],[1126.72,340.15,4.03,-1.71,3.82,1],[340.24,325.41,4.76,-1.14,3.63,1],[358.8,320.99,4.76,-1.14,3.63,0],[311.56,318.76,4.05,-0.97,4.01,0],[311.56,330.52,4.05,-0.97,4.01,0],[319.67,328.59,4.05,-0.97,4.01,1],[327.78,326.66,4.05,-0.97,4.01,1],[279.14,334.43,5.1,-1.21,4.91,0],[288.96,332.09,5.1,-1.21,4.91,0],[298.78,329.75,5.1,-1.21,4.91,0],[248.91,336.66,5.11,-1.22,3.64,0],[258.75,334.31,5.11,-1.22,3.64,1],[268.59,331.97,5.11,-1.22,3.64,0],[248.91,347.6,5.11,-1.22,3.64,1],[258.75,345.26,5.11,-1.22,3.64,1],[268.59,342.91,5.11,-1.22,3.64,0],[219.1,344.26,4.92,-1.17,3.55,1],[228.64,341.98,4.92,-1.17,3.55,0],[238.18,339.71,4.92,-1.17,3.55,0],[219.1,355.03,4.92,-1.17,3.55,0],[228.64,352.75,4.92,-1.17,3.55,1],[238.18,350.48,4.92,-1.17,3.55,0],[476.7,267.88,4.94,-1.57,3.76,1],[486.16,264.88,4.94,-1.57,3.76,0],[476.7,279.09,4.94,-1.57,3.76,0],[486.16,276.09,4.94,-1.57,3.76,0],[476.7,290.3,4.94,-1.57,3.76,0],[486.16,287.3,4.94,-1.57,3.76,0],[464.6,283.37,4.7,-1.49,3.53,1],[446.45,299.84,4.7,-1.49,3.53,1],[414.89,285.14,5.08,-1.61,4.01,1],[424.59,282.07,5.08,-1.61,4.01,1],[434.29,278.99,5.08,-1.61,4.01,0],[414.89,296.9,5.08,-1.61,4.01,1],[424.59,293.83,5.08,-1.61,4.01,0],[434.29,290.75,5.08,-1.61,4.01,1],[414.89,308.66,5.08,-1.61,4.01,1],[385.12,290.83,4.63,-1.47,4.42,0],[394.07,287.99,4.63,-1.47,4.42,1],[403.01,285.16,4.63,-1.47,4.42,1],[385.12,303.49,4.63,-1.47,4.42,1],[394.07,300.65,4.63,-1.47,4.42,0],[403.01,297.81,4.63,-1.47,4.42,0],[385.12,316.14,4.63,-1.47,4.42,0],[394.07,313.3,4.63,-1.47,4.42,0],[403.01,310.47,4.63,-1.47,4.42,1],[258.36,374.6,5.67,1.08,4.01,1],[269.17,376.67,5.67,1.08,4.01,0],[279.99,378.74,5.67,1.08,4.01,1],[385.88,349.64,4.95,-1.54,5.25,0],[395.37,346.69,4.95,-1.54,5.25,0],[404.85,343.74,4.95,-1.54,5.25,1],[370.21,356.72,4.68,-1.45,5.08,0],[471.74,332.65,4.76,-1.61,4.23,0],[480.88,329.55,4.76,-1.61,4.23,0],[490.01,326.46,4.76,-1.61,4.23,1],[168.18,420.97,5.08,1.26,3.9,1],[177.96,423.4,5.08,1.26,3.9,1],[187.75,425.82,5.08,1.26,3.9,0],[203.07,428.4,5.13,1.27,4.48,0],[212.94,430.85,5.13,1.27,4.48,0],[238.57,436.62,4.9,1.21,4.64,1],[248.05,438.97,4.9,1.21,4.64,0],[257.54,441.32,4.9,1.21,4.64,0],[402.66,414.86,4.13,-1.28,4.81,0],[410.81,412.34,4.13,-1.28,4.81,0],[374.33,422.26,4.17,-1.29,5.35,1],[382.54,419.72,4.17,-1.29,5.35,1],[346.76,429.76,3.85,-1.19,5.29,0],[354.45,427.38,3.85,-1.19,5.29,1],[317.45,436.93,4.35,-1.35,3.5,1],[325.95,434.29,4.35,-1.35,3.5,0],[334.46,431.66,4.35,-1.35,3.5,0],[334.46,442.3,4.35,-1.35,3.5,0],[472.85,433.47,5.23,1.25,3.67,0],[482.89,435.86,5.23,1.25,3.67,1],[492.93,438.25,5.23,1.25,3.67,0],[516.17,398.25,3.58,-1.65,3.37,1],[523.21,395,3.58,-1.65,3.37,1],[638.32,426.51,3.94,-1.59,4.15,0],[646.03,423.39,3.94,-1.59,4.15,1],[653.74,420.27,3.94,-1.59,4.15,0],[612.32,437.99,3.94,-1.59,3.96,0],[620.03,434.88,3.94,-1.59,3.96,0],[627.74,431.76,3.94,-1.59,3.96,0],[398.58,495.15,5.14,1.34,3.77,0],[408.44,497.72,5.14,1.34,3.77,1],[418.3,500.29,5.14,1.34,3.77,1],[462.14,506.94,5.34,1.39,5.06,1],[472.34,509.6,5.34,1.39,5.06,1],[482.53,512.26,5.34,1.39,5.06,0],[635.81,509.46,4.03,-1.83,4.54,0],[643.6,505.92,4.03,-1.83,4.54,0],[651.38,502.38,4.03,-1.83,4.54,0],[659.17,498.84,4.03,-1.83,4.54,0],[252.31,533.35,5.15,1.09,3.62,0],[262.26,535.45,5.15,1.09,3.62,0],[272.21,537.54,5.15,1.09,3.62,1],[325.9,549.4,4.53,0.95,3.18,1],[327.13,574.12,5.02,0.91,3.53,0],[458.23,588.28,5.86,1.65,4.3,0],[665.12,583.41,4.48,-1.65,4.48,0],[673.76,580.22,4.48,-1.65,4.48,1],[682.41,577.03,4.48,-1.65,4.48,0],[636.87,593.79,4.6,-1.7,4.35,1],[645.7,590.52,4.6,-1.7,4.35,1],[654.54,587.26,4.6,-1.7,4.35,1],[772.12,551.81,4.36,-1.61,3.35,0],[789.02,545.57,4.36,-1.61,3.35,0],[738.36,562.39,4.95,-1.83,3.69,1],[747.78,558.91,4.95,-1.83,3.69,1],[757.2,555.43,4.95,-1.83,3.69,0],[1032.5,443.41,3.68,-1.38,3.55,0],[1039.82,440.66,3.68,-1.38,3.55,0],[1047.15,437.92,3.68,-1.38,3.55,0],[1003.94,453.3,4.57,-1.71,3.66,1],[994.27,464.42,4.08,-1.53,4.49,0],[1256.48,409.21,5.04,1.13,5.58,1],[1266.23,411.39,5.04,1.13,5.58,0],[1275.98,413.57,5.04,1.13,5.58,1],[1288.66,413.67,5.66,1.27,3.56,0],[1299.43,416.08,5.66,1.27,3.56,1],[1310.19,418.49,5.66,1.27,3.56,0],[1288.66,424.45,5.66,1.27,3.56,1],[1299.43,426.86,5.66,1.27,3.56,0],[1310.19,429.27,5.66,1.27,3.56,0],[1194.64,466.81,3.41,-1.5,4.75,0],[1408.52,480.77,3.78,-1.42,3.92,0],[1322.95,510.84,4.21,-1.58,4.3,0],[939.07,571.5,4.38,1.51,3.03,0],[1116.02,564.25,4.18,-1.83,4.1,1],[1124.08,560.72,4.18,-1.83,4.1,1],[1132.14,557.19,4.18,-1.83,4.1,0],[1086.08,576.49,4.31,-1.89,4.44,1],[1094.35,572.87,4.31,-1.89,4.44,0],[1102.62,569.24,4.31,-1.89,4.44,1],[1056.85,588.74,4.1,-1.8,4.69,0],[1064.78,585.26,4.1,-1.8,4.69,1],[1072.72,581.78,4.1,-1.8,4.69,0]]}
 // Steam, smoke and silhouettes. Coordinates follow the camera of the 07 plate.
// makeCanvas(w,h) is supplied by the host so the browser and film share paint.
function drawAir(g,t){ return q444DrawAir08(g,t) }
const q444DrawAir08 = (() => {
  const {sin,cos,floor,min,max,imul,PI}=Math
  const clamp=x=>min(1,max(0,x)), smooth=x=>x*x*(3-2*x), fract=x=>x-floor(x)
  const stacks=[
    // mouth, plume length, wind displacement, mouth width, lifetime, density
    [542,159,103,-91,16,3.72,.53], [582,109,149,-133,24,4.68,.76],
    [615,128,123,-114,14,4.18,.54], [673,132,111,-105,12,4.74,.45],
    [711,96,133,-101,22,4.33,.70], [750,99,114,-92,13,3.91,.40],
    // The seventh stack is hidden by the crown of bone.
    [964,125,141,-101,23,4.88,.71], [1009,160,90,-69,14,3.87,.47],
    [1033,119,139,-116,13,4.31,.65]
  ]
  const vents=[
    // mouth, rise, direction of jet, interval, time offset, density, lifetime
    [605,316,94,-68,6.32,.85,.68,2.64],[704,263,63,-51,7.1,3.2,.37,1.91],
    [998,329,96,68,5.19,3.6,.67,2.42],[493,301,52,-39,4.73,1.4,.51,1.82],
    [1054,301,51,29,7.62,.12,.46,1.71],[1265,400,39,-14,5.53,1.6,.54,1.63],
    [773,465,35,-15,6.01,4.5,.60,1.34],[1372,554,43,-24,5.31,.14,.55,1.57]
  ]
  // Domain-warped pigment on eight different torn edges. Bake once, retaining
  // variation in the ink itself while the column grows, curls and diffuses.
  let sheet
  const side=78
  function prepare(){
    const w=side*4,h=side*4
    const c=makeCanvas(w,h),ctx=c.getContext('2d'),tile=ctx.createImageData(w,h)
    let seed=71
    const hash=()=>((seed=imul(seed,1664525)+1013904223>>>0)/4294967296)
    const grid=Float32Array.from({length:65536},hash)
    function n(x,y){
      const u=floor(x),v=floor(y),s=smooth(x-u),t=smooth(y-v),i=u+(v<<8)
      return (1-t)*(grid[i&65535]*(1-s)+grid[(i+1)&65535]*s)
        +t*(grid[(i+256)&65535]*(1-s)+grid[(i+257)&65535]*s)-.5
    }
    for(let v=0;v<h;v++)for(let u=0;u<w;u++){
      const x=(u%side+.5)*2/side-1,y=(v%side+.5)*2/side-1
      const p=u*.043,q=v*.043
      const a=x+.43*n(2*p+2,2*q),b=y+.36*n(1.7*p,1.7*q+3)
      const fog=.52*n(p*1.7+b,q*1.7+a)+.24*n(4*p+b,4*q+a)
        +.18*n(p*8,q*8)+.13*n(16*p,16*q)+.14*(hash()-.5)
      const alpha=clamp((1-x*x-y*y)*2.8)*smooth(clamp(.84-1.13*(a*a+b*b)+fog))
      const bright=v>=side*2,grain=(hash()-.5)*(bright?48:27)
      const shade=fog*(bright?94:51)+grain-y*(bright?12:6)
      const j=(v*w+u)*4,d=tile.data
      d[j]=(bright?235:29)+shade
      d[j+1]=(bright?211:20)+shade
      d[j+2]=(bright?168:16)+shade
      d[j+3]=alpha*255
    }
    ctx.putImageData(tile,0,0)
    sheet=c
  }
  function column(g,t,z,i,steam){
    const [x,y,rise,wind,, ,density]=z
    const life=steam?z[7]:z[5],count=steam?13:17,phase=i*4.782
    const cycle=t/life+phase,offset=floor(cycle*count)
    const drift=wind*(steam?1:.94+.14*sin(.72*t+.008*x))
    for(let j=0;j<count;j++){
      const birth=offset-j,age=cycle-birth/count,tail=1-age
      const stamp=(birth+i*5)&7,spin=phase+birth*2.395
      let alpha=density*clamp(age*count*1.48)*tail*(1-age*age)
      if(steam){
        // Pulse at emission, then let each puff keep drifting as the tap shuts.
        const f=fract((t-age*life+z[5])/z[4])
        const jet=smooth(clamp(f*17))*smooth(clamp((.41-f)*4.6))
        alpha*=jet+.032
      }else{
        alpha*=.85+.13*sin(2.93*t-8*age+phase)+.09*cos(spin)
      }
      if(alpha<.009)continue
      const ascent=age*(steam?1.31-.31*age:1.07-.07*age)
      const size=steam?6+age*rise*.82:z[4]+age*rise*.69
      const width=size*(1.18+.18*sin(spin+age*3))
      const height=size*(1.04+.16*cos(spin*.7))
      const px=x+drift*age*age+sin(.96*t+phase+age*9)*age*12
        +sin(spin+age*2.75)*size*(.065+.17*age)
      const py=y-rise*ascent+age*cos(spin*1.51)*height*.15
      if(py+height*.5<0)continue
      g.globalAlpha=alpha
      g.drawImage(sheet,(stamp&3)*side,((stamp>>2)+(steam?2:0))*side,side,side,
        px-width*.5,py-height*.53,width,height)
    }
  }
  function birds(g,t){
    // Broken groups follow the updraft. Each pair of wings includes a glide.
    g.strokeStyle='#1b120f'
    g.lineCap='round'
    for(let j=0;j<3;j++)for(let i=0;i<(j===1?5:7);i++){
      const p=fract((t+8+j*5.03)/(21+j*2.26)),f=j===1?1:-1
      const x=(j===1?396:1180)+f*(p-.45)*780+(i-3)*16+7*sin(t*.53+i*3)
      const y=82-44*Math.cos(p*PI*2.2+j*.69)+14*sin(i*7.5+j)+3.5*sin(t*1.6+i)
      const w=2.15+j*.38+sin(1.29*i)*.78
      const flap=sin(t*(11.2+i*.56)+i*2.93)
      const dy=w*(.43+flap*.8*clamp(.13+1.1*sin(t*2.1+i*.97)))
      const tilt=w*.2*sin(i+.73*t)
      g.globalAlpha=.93*clamp((min(p,1-p)-.04)*9)*clamp((74-y)/16+clamp((Math.abs(x-793)-250)/40))
      if(g.globalAlpha<.01)continue
      g.lineWidth=.31+w*.18
      g.beginPath()
      g.moveTo(x-w*1.54,y-dy+tilt);g.quadraticCurveTo(x-w*.52,y-dy-.64,x,y)
      g.quadraticCurveTo(x+w*.86,y-dy-.58,x+w*1.56,y-dy-tilt);g.stroke()
    }
  }
  function sparks(g,t){
    for(let i=0;i<25;i++){
      const v=fract(t/(1.4+.34*(i%7))+i*.617)
      const x=(i%2?673:952)+sin(i*2.31)*63-21*v*v+10*v*sin(i*7+v*8)
      const y=311+36*sin(i*7.39)-v*(68+(i*31)%53)
      const size=.54+sin(i*.92)**2*.86
      g.globalAlpha=.85*sin(v*PI)*(.75+.23*cos(t*5+i))
      g.fillStyle='#ff6d22';g.fillRect(x-size,y-size,2.1*size,2.67*size)
      g.fillStyle='#ffdb62';g.fillRect(x-size*.5,y-size*.58,size,size*1.29)
    }
  }
  return function drawAir(g,t){
    if(!sheet)prepare()
    g.save()
    g.imageSmoothingEnabled=true
    for(let i=0;i<stacks.length;i++)column(g,t,stacks[i],i,false)
    for(let i=0;i<vents.length;i++)column(g,t,vents[i],i,true)
    birds(g,t);sparks(g,t)
    g.restore()
  }
})();

;
// Đảo 08 • Street traffic. All distances use the original oblique lots and bridge profiles.
// The cycle clock is driven by the main view. Pausing, zooming and playback need no shared state.
// 14.1 · A real little tide schedule: arrive, dwell while the quay works,
// leave, then disappear behind the shipping lane. Shared only by the ink layers.
const quay141=t=>{
 const phase=((t+2)%38+38)%38;
 const ease=u=>(u=Math.max(0,Math.min(1,u)),u*u*(3-2*u));
 let u=0,facing=1;
 const state=phase<7?'arriving':phase<19?'docked':phase<29?'leaving':'away';
 if(state==='arriving')u=ease(phase/7);
 else if(state==='docked'){u=1;if(phase>16)facing=1-2*ease((phase-16)/3)}
 else if(state==='leaving'){u=1-ease((phase-19)/10);facing=-1}
 const x=705+151*u-20*u*u-(state==='leaving'?105*ease((phase-25)/4):0);
 const y=684-58*u-42*u*u+(state==='leaving'?30*ease((phase-25)/4):0);
 return {phase,state,u,x,y,facing,size:1.25-.61*u,
  alpha:state==='away'?0:state==='arriving'?ease(phase/1.3):state==='leaving'?ease((29-phase)/2):1};
};
var drawCrowd=(()=>{
 const {sin,cos,hypot,PI,abs,min,max}=Math,tau=PI*2,pitch=.478,roads=[],people=[]
 // Segments retain their terrain elevation so a step up an arch is still a forward step.
 function span(ax,ay,bx,by,h){
   return Array.from({length:13},(_,i)=>{
     const u=i/12
     return [ax+u*(bx-ax),ay+u*(by-ay),4*h*u*(1-u)]
   })
 }
 // [projected x, projected y, elevation] in 1600 × 900 design space.
 function lane(n,mps,depth,width,points){
   let len=0,segs=[]
   for(let j=1;j<points.length;j++){
     const [x,y,z=0]=points[j-1],[x1,y1,z1=0]=points[j],d=hypot(x1-x,(y1-y)/pitch)
     segs.push({from:len,to:len+d,x,y,z,dx:(x1-x)/d,dy:(y1-y)/d/pitch,dz:(z1-z)/d})
     len+=d
   }
   const id=roads.length
   roads.push({len,segs})
   for(let j=0;j<n;j++){
     const key=people.length
     // Stagger start phases across each lane. Opposing pedestrians keep to different sides.
     const speed=mps*(.94+.104*((j*7+id*5)%13)/12)
     const stop=.5+((key*11)%8)*.19
     const walk=len/speed+.42,cycle=2*(walk+stop)
     let phase=cycle*((id*.313+(j+.19)/n)%1)
     people.push({len,segs,id,key,stop,speed,walk,cycle,phase,width,
       tone:(key*11+id*7)%9,gear:(key*5+id)%7,k:depth*(.91+.15*((key*3)%7)/6)})
   }
 }
 lane(4,15,.92,3.6,[[272,421],[287,430],...span(287,461,302,531,6),[316,532],[327,531]])
 lane(4,16,1,3.8,[[575,421],[562,436],...span(562,452,602,548,12),[610,557],[640,559]])
 lane(3,17,1,4.2,[[690,405],...span(680,411,698,506,9),[713,514],[746,534]])
 lane(5,16,1.06,4.7,[[716,549],[733,546],...span(762,541,972,521,18),[994,510],[1019,506]])
 lane(4,16,.96,3.9,[[1056,388],...span(1029,399,1119,484,12),[1103,499],[1080,506]])
 lane(4,16,.92,3.7,[[1181,321],...span(1193,347,1212,446,9),[1182,447],[1167,449]])
 lane(3,14,.94,2.8,[[1387,357],...span(1358,370,1352,471,6),[1341,480]])
 // Floodgate promenade, stall aisles, aprons, uphill and dockside streets.
 lane(4,13,.94,3.7,[[712,419],[755,431],[807,439],[855,438],[884,431],[905,422]])
 lane(4,15,.90,3.7,[[287,424],[330,410],[381,395],[423,384],[467,395]])
 lane(3,15,.87,3.3,[[1191,321],[1204,310],[1239,300],[1263,288],[1296,285]])
 lane(4,14,.96,3.4,[[365,538],[380,540],[420,546],[460,550],[476,553]])
 lane(3,14,1.04,2.8,[[505,558],[518,570],[547,591],[575,618]])
 lane(3,12,1.02,2.3,[[1013,523],[1039,529],[1063,525],[1104,513],[1125,503]])
 lane(3,13,1.04,2.9,[[972,515],[1001,498],[1051,487],[1095,476]])
 lane(2,14,.98,2.9,[[1225,460],[1243,497],[1248,531]])
 lane(3,14,.97,3.1,[[1095,555],[1130,542],[1175,522],[1214,508]])
 lane(2,14,.94,2.6,[[211,394],[243,403],[272,413]])
 lane(2,14,1,2.4,[[586,565],[613,569],[649,567],[671,556]])
 const palette=[
  ['#922e19','#f09644'],['#373e22','#b2c267'],['#9d6b27','#fedd82'],
  ['#413125','#c49559'],['#5c2015','#f16c33'],['#65543a','#dfca98'],
  ['#263127','#869564'],['#784122','#e4b25f'],['#2f2721','#cd5b29']
 ]
 const ink='#130f0b'
 function point(p,d){
   let i=0,s=p.segs
   while(i<s.length-1&&d>s[i].to)i++
   const a=s[i],v=d-a.from
   return [a.x+a.dx*v,a.y+a.dy*pitch*v-a.z-a.dz*v,a.dx,a.dy]
 }
 function pose(p,t){
   const {len,speed,walk,stop,cycle,phase,width}=p,T=(t+phase)%cycle,dir=T<walk+stop?1:-1
   const u=T%(walk+stop),v=min(u,walk-u),ease=.42
   // Smooth slowdown, a pause, then a short turn. Feet stop where the body stops.
   const drift=v<ease?(max(0,v)**2)*.5/ease:v-ease*.5
   const along=speed*drift,D=u>walk/2?len-along:along,d=dir>0?D:len-D
   const [x,y,dx,dy]=point(p,d)
   const pre=point(p,max(0,d-5)),post=point(p,min(len,d+5))
   const turn=dir*(u<=walk?1:cos(PI*(u-walk)/stop))
   const a=turn*(pre[2]+post[2]+dx*1.5),b=turn*(pre[3]+post[3]+dy*1.5)
   const n=max(.001,hypot(pre[2]+post[2]+dx*1.5,pre[3]+post[3]+dy*1.5))
   // Keep footprints on the deck. Only use the perspective-compressed distance for projection.
   const side=min(1,min(d,len-d)/8)*width*dir
   const k=p.k
   return {p,x:x-dy*side,y:y+dx*pitch*side,k,dx:a/n,dy:b/n,
    phase:(d*dir/(8.25*k)+p.key*.073)*tau,weight:min(1,max(0,v)/.32)}
 }
 function paint(g,pose,t){
   const {p,x,y,k,dx,dy,phase:q,weight:w}=pose
   const valve=(p.id===3||p.id===13)&&x>955&&x<1000
   const pipe=p.id===5&&y>341&&y<407
   const crane=p.id===0&&y>483
   const mask=valve||pipe||crane
   if(mask){
     // The pipes cross the two decks in front of walkers. Reveal only the part outside the metal.
     g.save()
     g.beginPath();g.rect(0,0,1600,900)
     if(valve){g.moveTo(991,515);g.arc(978,515,13,0,tau)}
     else if(crane){g.moveTo(270,494);g.lineTo(333,520);g.lineTo(332,534);g.lineTo(270,508);g.closePath()}
     else {g.moveTo(1180,345);g.lineTo(1190,345);g.bezierCurveTo(1197,377,1193,387,1228,388);g.lineTo(1228,397);g.bezierCurveTo(1187,394,1186,387,1180,345);g.closePath()}
     g.clip('evenodd')
   }
   const facing=dx<0?-1:1,profile=abs(dx),toward=dy>0
   const [coat,rim]=palette[p.tone],light=p.gear===0||p.gear===3
   const a=sin(q)*w,b=cos(q)*w,bob=.24*cos(2*q)*w+.105*sin(t*2.3+p.key)
   const swing=1.92*a,hood=p.gear===1||p.gear===4
   g.save()
   g.translate(x,y);g.scale(k,k)
   g.fillStyle='#0e0a08ad';g.beginPath();g.ellipse(-1,.1,3.48,1.04,.06,0,tau);g.fill()
   g.lineJoin='round';g.lineCap='round'
   function limb(x1,y1,x2,y2,x3,y3,m,c){
     g.lineWidth=m;g.strokeStyle=c;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.stroke()
   }
   // Each leg passes under the body on contact, and lifts the heel only on the return.
   for(let s of [-1,1]){
     const lift=max(0,s*b),footX=s*(swing*dx+.57+.43*abs(dy)),footY=s*swing*dy*pitch-1.2*lift
     limb(s*.54,-4.6+bob,footX*.54+.64*dx*lift,-2.53+footY*.6,footX,footY-.32,1.43,ink)
     limb(footX,footY-.28,footX+.29*facing,footY-.21,footX+.68*facing,footY-.23,.78,ink)
   }
   g.translate(.17*dx*w,bob)
   const arm=(s,near)=>{
     const x0=s*(1.41-profile*.58),el=x0-s*.91*a*dx+dx*.18
     const greet=near&&(pose.wave||!light&&(p.id===12||p.id===13))?(1-w)*(.91+.09*sin(16*t)):0
     const wrist=x0-s*1.57*a*dx+dx*.55+s*greet*1.54,level=-4.72-abs(a)*.45-s*.48*a*dy-4.89*greet
     limb(x0,-7.85,el,-6.25,wrist,level,1.75,ink)
     if(near)limb(x0,-7.85,el,-6.28,wrist,level,.78,coat)
     if(near&&light){
       const px=wrist+dx*.45,py=level+1.51+.23*sin(q)*w
       g.fillStyle='#341405';g.fillRect(px-1.1,py-1.22,2.28,2.58)
       g.fillStyle='#ff9b2a';g.fillRect(px-.82,py-.91,1.65,1.89)
       g.fillStyle='#ffef98';g.fillRect(px-.5,py-.78,1,1.31)
     }
   }
   arm(-facing,false)
   const s=1.99-.49*profile
   g.fillStyle=ink;g.fillRect(-s,-8.44,s*2,4.8)
   g.fillStyle=coat;g.fillRect(.51-s,-8.21,2*s-1.02,4.05)
   g.fillStyle=rim;g.fillRect(.27-s,-8.44,s+.94,.84);g.fillRect(.32-s,-7.7,.59,2.14)
   if(p.gear===6){g.fillStyle='#25170c';g.fillRect(-2.4*dx-1.03,-7.8,2.36,3.01);g.fillStyle='#a3773e';g.fillRect(-2.4*dx-.89,-7.55,1.73,.72)}
   arm(facing,true)
   // A cap, a wrapped hood, or a bare head, with the face shaded when walking away.
   g.translate(.43*dx,0)
   g.fillStyle=ink;g.beginPath();g.ellipse(0,-9.68,1.55,1.73,0,0,tau);g.fill()
   if(toward||profile>.74){
     g.fillStyle='#bb7940';g.fillRect(.94*dx-.63,-9.83,1.26,1.46)
   }
   if(hood){
     g.fillStyle=coat;g.fillRect(-1.6,-11,3.2,1.24)
     g.fillStyle=rim;g.fillRect(-1.48,-11.14,2.64,.64)
   }else if(p.gear===2||p.gear===3){
     g.fillStyle=ink;g.fillRect(-2.2,-10.68,4.4,1.02)
     g.fillStyle=rim;g.fillRect(-1.65,-11.16,3.3,.67)
   }else{
     g.fillStyle='#846038';g.fillRect(-.94,-11.1,1.4,.5)
   }
   g.restore()
   if(mask)g.restore()
 }
 return function drawCrowd(g,t){
   const frame=people.map(p=>pose(p,t));
   // Three anonymous workers use the same resident silhouettes. A wave on
   // arrival, two steps to collect a load while moored, then back to their posts.
   const q=quay141(t),meet=q.state==='docked',wave=q.state==='arriving'||q.state==='leaving';
   const task=meet?Math.sin(Math.PI*Math.min(1,(q.phase-7)/12)):0;
   const at=[[668,555,0,12,2],[740,539,1,13,4],[1037,529,2,12,0]];
   for(const [x,y,i,id,gear] of at){
    const p={id,key:66+i,tone:[5,2,7][i],gear,k:1.08};
    frame.push({p,x:x+(i%2?-1:1)*task*(i===1?14:8),y:y+task*2,k:p.k,dx:i===1?-1:1,dy:.18,
      phase:q.phase*4+i,weight:meet&&task>.18?.72:0,wave})
   }
   frame.sort((a,b)=>a.y-b.y);
   for(const citizen of frame)paint(g,citizen,t)
 }
})();

;
// Đảo 08 · tide. Coordinates follow the foreshortened quays in the 07 plate.
// The phase field is evaluated directly in seconds, including when seeking in film.
var drawTide=(()=>{
 const {sin,cos,min,max}=Math
 const sm=x=>{x=min(1,max(0,x));return x*x*(3-2*x)}
 const mod=(x,n)=>x-n*Math.floor(x/n)
 // A small fixed bank of specular flecks. All strips drift with the same swell.
 const water=[
   [855,498,35,9,'#bcf94a',.64],[836,545,24,18,'#9ad536',.32],
   [853,581,17,36,'#a3da40',.22],[819,623,44,52,'#99cb36',.21],
   [209,505,17,62,'#ff9434',.29],[148,479,10,47,'#f2b054',.39],
   [257,659,28,49,'#e99440',.32],[476,687,20,33,'#f6a834',.45],
   [595,680,35,21,'#ff9330',.25],[698,642,21,42,'#e58135',.31],
   [1050,690,28,28,'#fed572',.35],[1177,654,28,51,'#ff9f34',.4],
   [1309,588,20,38,'#fa9734',.34],[1398,590,23,50,'#e78a3a',.39],
   [1439,538,15,58,'#fc932e',.32],[1481,505,20,52,'#ffaf45',.25],
   [361,483,20,14,'#ffaf45',.33],[1136,417,16,12,'#ec943e',.27]
 ]
 const anchored=[
   // x, y, bearing, scale, skiff, slack in mooring, phase
   [156,535,.21,.43,1,8,3],[1462,434,.11,.49,1,8,7],
   [854,569,-.29,.35,1,6,13],[205,603,-.08,.84,0,4,19],
   [1366,617,-.24,.96,0,4,23],[1198,626,.27,.56,1,3,27],
   [395,648,.18,.66,1,5,31],[971,663,.15,.48,1,5,42]
 ]
 const traffic=[[274,1.19,0],[735,.86,0],[1218,.69,0]]
 function glints(g,x,y,w,h,t,p,col,a,count){
   g.fillStyle=col
   for(let j=0;j<count;j++){
     const depth=(j+.35)/count,q=p+j*7.27
     const wave=sin(t*2.62-q*.88),r=cos(t*2.05+j*1.6+p)
     const extent=w*(.09+.52*(1-depth))*(1+.49*r)
     const px=x+w*(.39*sin(q*1.87)+.14*wave)-extent*.5
     const py=y+h*depth+.96*wave
     g.globalAlpha=a*(.54+.46*r)*(1-depth*.89)
     g.fillRect(px,py,extent,.94+.37*wave)
   }
 }
 function vessel(g,ships,t,x,y,angle,k,skiff,p,sail,opacity=1,facing=1){
   let lift=k*(.97*sin(t*1.81+p)+.58*sin(t*2.72-1.9*p))
   let pitch=angle+.022*cos(t*1.84+p)+.012*sin(t*2.81-.25*p)
   let lx=skiff?-26:-9
   // Distorted wake and broken reflections stay horizontal even as the hull pitches.
   g.save();g.translate(x,y+lift);g.scale(k*(facing<0?-1:1)*Math.max(.6,Math.abs(facing)),k)
   glints(g,lx,9,20,skiff?22:38,t,p,'#ff9936',.86*opacity,skiff?11:18)
   if(!skiff)glints(g,20,9,14,21,t,p+1.76,'#f3bc53',.66*opacity,12)
   g.rotate(pitch)
   if(sail){
     // Ripples travel away from the stern. The near end of each arc is aligned
     // with the boat's waterline, and dies down before phase wrap.
     g.fillStyle='#d1ad65'
     for(let j=0;j<32;j++){
       let u=mod(j*.61803+t*.49,1),q=j*9.57+p
       let xx=-29-u*(66+17*cos(q)),yy=5+(j%2?1:-1)*(1+u*(6+5*sin(q)))
       g.globalAlpha=opacity*.53*(1-u)*sm(10*u)
       g.fillRect(xx,yy+sin(t*3+q),5+6*u+3*cos(q),.73+.65*sin(q)**2)
     }
     g.strokeStyle='#e3c48b';g.lineWidth=.82
     for(let j=0;j<5;j++){
       let u=mod(j*.2+t*.6,1)
       g.globalAlpha=opacity*.56*sm(u*8)*(1-u)
       g.beginPath();g.moveTo(44-u*6,-1+u)
       g.quadraticCurveTo(39-u*12,10+u*6,16-u*44,11+u*8)
       g.stroke()
     }
   }
   g.globalAlpha=opacity
   g.drawImage(ships,skiff?240:0,0,240,152,-60,-52,120,76)
   g.fillStyle='#fff0a0'
   g.globalAlpha=opacity*(.51+.23*sin(p+t*1.87)+.16*cos(t*4.33-p))
   g.fillRect(skiff?-27:-14,skiff?-19:-38,2.2,2)
   g.restore()
 }
 return function drawTide(g,t,ships,arrival){
   g.save()
   for(let j=0;j<water.length;j++){
     let [x,y,w,h,c,a]=water[j]
     glints(g,x,y,w,h,t,j*1.64,c,a,16)
   }
   for(let j=0;j<anchored.length;j++){
     const [x,y,a,k,skiff,d,p]=anchored[j]
     if(arrival!=null && x>670 && x<1010)continue
     if(arrival==null && x===854)continue // the scheduled launch now uses this berth
     const drift=sin(.34*t+p),slack=cos(.41*t+p)
     vessel(g,ships,t,x+d*drift,y+d*.23*slack,a+.035*slack,k,skiff,p,false)
   }
   // The opening launch rounds the end of the jetty and slows in the
   // mouth of the canal. Keep the ferry and its lanterns inside the channel.
   if(arrival!=null){
     const u=1-Math.pow(1-Math.min(1,arrival/2.92),2.3)
     const x=705+151*u-20*u*u+Math.sin(t*1.8)*.8
     const y=684-58*u-42*u*u
     const k=1.25-.61*u
     const pitch=-.08-.26*u
     g.save()
     g.translate(x,y)
     g.fillStyle='#0a0805';g.globalAlpha=.7
     g.beginPath();g.ellipse(0,3*k,49*k,7*k,pitch,0,Math.PI*2);g.fill()
     g.restore()
     vessel(g,ships,t,x,y,pitch,k,0,4,u<.97)
     g.restore()
     return
   }
   const q=quay141(t);
   if(q.alpha>0){
    vessel(g,ships,t,q.x,q.y,-.08-.26*q.u,q.size,0,4,
      q.state!=='docked',q.alpha,q.facing);
    // A brass signal on the established quay; a calm green light means docked,
    // amber means manoeuvring. Never alter the green eye or its click targets.
    const light=q.state==='docked'?'#b5e850':'#f3ac48';
    g.save();g.globalAlpha=.65+.21*sin(t*3);
    g.fillStyle='#15120d';g.fillRect(742,526,4,12);
    g.fillStyle=light;g.fillRect(742.7,525,2.6,4.2);
    glints(g,744,539,12,14,t,2.4,light,.3,4);g.restore();
   }
   // The low shipping lane passes the piers in front, fading only into the
   // near silhouettes of the dark corner winches. Keep hulls above the HUD.
   for(let j=0;j<traffic.length;j++){
     const [origin,k,skiff]=traffic[j]
     // Independent throttle curves keep the convoy clear even on long loops.
     const throttle=30*(sin(t*.115+2.16*j)-sin(2.16*j))
     const x=mod(origin+14.6*t+throttle+80,1760)-80
     const near=sm((x-112)/110)*sm((1492-x)/110)
     if(!near)continue
     const z=(x-820)/700
     const y=698-13*z*z+2.4*sin(x*.011+j)
     g.save()
     if(near<1){
       // Clip to the foreground at either bank and dim each departing lantern.
       g.beginPath();g.rect(111,600,1375,152);g.clip()
     }
     // Two traffic lanes never paint on top of a launch in the foreground.
     const avoid=q.alpha?1-q.alpha*(1-sm((Math.hypot(x-q.x,(y-q.y)*2)-70)/44)):1;
     if(avoid>.015)vessel(g,ships,t,x,y,-.043*z+.026*cos(x*.011+j),k,skiff,37+8*j,true,near*avoid)
     g.restore()
   }
   g.restore()
 }
})()

;
// Paint only on a transparent surface. The occlusion map clears the steelwork
// behind glass, masonry and overhead wires before painting the rest of the city.
const life=(()=>{
 const {sin,cos,PI,min,max,floor}=Math, tau=2*PI
 const sat=x=>max(0,min(x,1)),ease=x=>(x=sat(x),x*x*(3-2*x))
 const bulbs=new Map()
 function bloom(g,x,y,w,h,color,intensity){
  if(intensity<.012)return
  if(!bulbs.has(color)){
   const s=makeCanvas(96,96),c=s.getContext('2d'),q=c.createRadialGradient(48,48,0,48,48,48)
   q.addColorStop(0,'#'+color);q.addColorStop(.29,'#'+color+'96');q.addColorStop(1,'#'+color+'00')
   c.fillStyle=q;c.fillRect(0,0,96,96);bulbs.set(color,s)
  }
  let a=g.globalAlpha
  g.globalAlpha=a*sat(intensity);g.drawImage(bulbs.get(color),x-w,y-h,w*2,h*2);g.globalAlpha=a
 }
 function oval(g,x,y,w,h,c,rot=0){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,rot,0,tau);g.fill()
 }
 const cells=[8,10,12,15,16,18,21]
 function machine(g,t,sheet){
  const motor=t+.079*sin(3.6*t)+.015*sin(7.2*t)
  let i=-1
  for(const [x,y,a,b,n,on] of coordinates.gearData){
   ++i
   let j=cells.indexOf(n),edge=i>=28
   let dir=([1,3,5,7,8,10,12,13,14,16,18,20,22,24,26,29,30].includes(i)?-1:1)
   g.save();g.translate(x,y);g.scale(a/105,b/105)
   g.rotate(i*1.61+dir*motor*(edge?(a>80?3:6.32):i<4?12:i<=16?10:8)/n)
   if(edge)g.globalAlpha=.54
   g.drawImage(sheet,(j%4)*256,floor(j/4)*256,256,256,-128,-128,256,256)
   oval(g,0,0,14,14,'#100e0a')
   oval(g,0,-2,10,10,on?'#ffbf37':'#84633b')
   oval(g,-3,-5,4,3,on?'#fff696':'#c59e61')
   g.restore()
   if(on)bloom(g,x,y,a*.82,b*.82,'ffa136',.32+.23*sin(t*3.6))
  }
 }
 const track=x=>x<340?323-(x-224)*47/116:276-(x-340)*51/151
 function rail(g,t){
  const head=200+(231+t*41)%493
  g.save()
  g.beginPath();g.moveTo(224,323);g.lineTo(340,276);g.lineTo(492,225);g.lineTo(492,147);g.lineTo(224,238);g.clip()
  for(let i=3;i>=0;i--){
   const x=head-i*46-22
   if(x<199||x>515)continue
   g.save()
   g.globalAlpha=ease((x-199)/37)*ease((521-x)/44)
   g.transform(1,(track(x+22)-track(x-22))/44,0,1,x,track(x))
   function b(u,v,w,h,c){g.fillStyle='#'+c;g.fillRect(u,v,w,h)}
   b(-24,-9,48,3,'130d06');b(-22,-23,44,18,'19130d');b(-21,-20,42,12,'762c15')
   b(-20,-22,39,2,'6d5733');b(-22,-11,44,1.25,'ef9342')
   for(let j=0;j<6;j++)b(-18+j*6.5,-18,4.3,5.4,['ebb336','ffcb59','1f1d11','ded279','b65616'][(i*3+j)%5])
   for(let u of [-15,15]){
     oval(g,u,-5.5,3.5,3.5,'#0a0806');oval(g,u,-5.5,1.6,1.6,'#bf7831')
   }
   if(!i){
    b(2,-23,20,15,'241c13');b(3,-21,18,1.7,'a45d2d')
    b(11,-32,6,10,'1e190e');b(9,-32,10,2,'60482a')
    b(20,-15,3,5,'ffe07c');b(5,-17,2,7,'664323')
    bloom(g,23,-13,26,12,'ffac2a',.9)
    for(let k=0;k<12;k++){
     let r=((t*.91+k/12)%1)
     bloom(g,14-74*r,-32-51*r+sin(10*r)*3,6+r*20,5+r*13,'f5dbad',.56*(1-r))
    }
   }
   g.restore()
  }
  g.restore()
 }
 const gaze=[[.62,-20,3,.18],[1.49,8,-1,.2],[2.67,26,6,.19],[3.81,19,3,.14],[4.67,-21,4,.22],[5.47,-26,2,.11],[6.65,3,1,.17],[7.35,18,-5,.16],[8.92,-4,6,.17],[9.56,-22,5,.21],[11.04,16,1,.24],[12.77,24,-6,.18],[13.43,3,0,.21],[15.94,-17,4,.17],[17.21,-25,1,.19],[18.67,0,0,.2]]
 function watcher(g,time,sheet,lock=0,answer){
  let t=time%20,open=.982+.017*cos(time*2.9),dx=0,dy=0
  for(let a of [1.44,5.93,6.53,10.95,15.8,19.37]){
   let u=t-a
   if(u>=0&&u<.52)open*=1-ease(u/.148)+ease((u-.223)/.282)
  }
  for(let [at,x,y,len] of gaze){
   if(t<=at)break
   let f=ease((t-at)/len)
   dx+=f*(x-dx);dy+=f*(y-dy)
  }
  if(answer){
   dx+=(answer.dx-dx)*answer.mix;dy+=(answer.dy-dy)*answer.mix
   open+=(1-open)*max(answer.look,answer.key==='go104'?answer.mix:0)
  }
  open+=(1-open)*lock;dx*=1-lock;dy*=1-lock
  g.save();g.translate(826,356);g.rotate(-.093);g.scale(.56,.517)
  function rim(z){
   let top=17-102*z,bot=17+68*z
   g.beginPath();g.moveTo(-113,0)
   g.bezierCurveTo(-38,top,42,top+3*z,113,0)
   g.bezierCurveTo(42,bot,-38,bot-3*z,-113,0);g.closePath()
  }
  function edge(color,w){g.lineWidth=w;g.strokeStyle=color;g.stroke()}
  rim(1);edge('#0b1706',9);g.save();g.clip()
  g.drawImage(sheet,512,512,256,256,-128,-128,256,256)
  rim(open);edge('#251509',11);edge('#0b0905',5)
  if(open>.018){
   g.save();g.clip()
   g.drawImage(sheet,0,512,256,256,-128,-128,256,256)
   g.save();g.translate(dx+sin(time*5)*.7*(1-lock),dy+.8*cos(4*time)*(1-lock))
   let sz=65.8+1.15*sin(time*1.45)
   g.drawImage(sheet,256,512,256,256,-sz,-sz,2*sz,2*sz)
   let pupil=16+2.6*sin(time*1.07)+4*(1-open)
   oval(g,0,0,pupil+1.7,35,'#e4ff56');oval(g,0,0,pupil,34,'#0a1707')
   oval(g,0,0,pupil*.66,27,'#020603')
   oval(g,-23-dx*.26,-22,10,6,'#ffffbd',-.38)
   oval(g,-10-dx*.28,-27,3,2.4,'#ffffdc')
   g.restore()
   let top=12-75*open,shadow=g.createLinearGradient(0,top,0,top+26)
   shadow.addColorStop(0,'#0a1001de');shadow.addColorStop(1,'#0a100100')
   g.fillStyle=shadow;g.fillRect(-113,-74,226,140)
   g.restore()
   rim(open);edge('#aeef40',1.9)
  }
  g.restore()
  rim(1);edge('#939435',1.4)
  g.globalCompositeOperation='screen'
  bloom(g,-43,-9,149,73,'b6fd32',.19*open)
  bloom(g,8,0,218,171,'9aff16',.25*open)
  g.restore()
  g.save();g.globalCompositeOperation='screen'
  const pulse=.82+.18*sin(time*2.63)
  bloom(g,837,433,106,20,'afe72a',.39*open*pulse)
  bloom(g,824,365,157,74,'85ef14',.16*open*pulse)
  g.restore()
 }
 function lights(g,t){
  let i=0
  for(const [x,y,w,s,h,lit] of coordinates.windows){
   i++
   let phase=(t/(4.5+(i*3.543)%12)+i*.6180339+.03*sin(i))%1
   let weight=ease(phase*38)*ease(((lit?.23:.34)-phase)*52)
   if(weight<.02||i%7===0)continue
   g.save();g.transform(1,s/w,0,1,x,y)
   g.globalAlpha=weight*(lit?.88:.91)
   g.fillStyle=lit?'#19160c':i%5===0?'#cee660':i%2?'#ffc253':'#ed8837'
   g.fillRect(0,0,w,h)
   g.fillStyle='#211708';g.fillRect(w*.5,0,.72,h)
   if(!lit)bloom(g,w/2,h/2,2.4*w+2,2*h+1,i%5===0?'caff3c':'ff962b',.41)
   g.restore()
  }
  g.save();g.globalCompositeOperation='screen'
  for(let [x,y,r,col] of coordinates.lights){
   ++i
   const f=.5+.5*sin(t*(1.48+i%5*.32)+4.3*i)
   let a=f*f*(.75+.24*cos(12*t+i))
   if(i%4===0)a*=ease(sin(t*1.5+i))
   bloom(g,x,y,6.8*r,6.3*r,col,a*.87)
   bloom(g,x,y,1.6*r,1.5*r,'fffc9b',a)
  }
  for(const [x,y] of [[353,235],[821,204],[1259,314]]){
   let a=.5+.4*sin(t*2+x)+.1*sin(12*t+y)
   bloom(g,x,y,42,16,'ff6e06',a*.39)
  }
  // Pulses of pressure travelling under the bolted seam
  for(let j=0;j<9;j++){
   let u=((t*.71+j/100)%1),v=1-u
   let x=792*v**3+2343*v*v*u+2475*u*u*v+780*u**3,y=294*v**3+747*v*v*u+606*v*u*u+171*u**3
   bloom(g,x,y,8,10,'ff4410',.17*sin(u*PI))
  }
  g.restore()
 }
 // Devices sit at surveyed roof corners. Their movement is driven by the
 // island clock so the title, overview, cutaways and magnifier agree.
 function workday(g,t){
  const ink='#170f09',brass='#bd8341',edge='#ffd079';
  function line(a,b,x,y,color,width){
    g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  // Two hand-cranked jib lifts. Retract rope before the carriage rolls back.
  function winch(x,y,dir,phase){
    const q=(t/13+phase)%1,p=ease((q-.3)/.16)-ease((q-.76)/.19);
    const height=16+26*(1-ease((q-.09)/.18)+ease((q-.55)/.12)-ease((q-.69)/.1));
    g.save();g.translate(x+dir*43*p,y+16*p);g.scale(dir,1);
    g.fillStyle=ink;g.fillRect(-6,-6,12,9);
    g.fillStyle=brass;g.fillRect(-4,-4,8,3);
    g.rotate(.042*sin(t*2.36+phase)+.06*sin(PI*p));
    line(-2,1,-2,height,ink,2.2);line(2,1,2,height,ink,1.8);
    line(-2,2,-2,height-1,brass,.76);
    g.translate(0,height);
    line(-11,9,0,0,ink,2);line(11,9,0,0,ink,2);
    g.fillStyle=ink;g.fillRect(-14,8,28,17);
    g.fillStyle='#80462a';g.fillRect(-12,10,24,13);
    g.fillStyle='#4c2a16';g.fillRect(4,10,8,13);
    line(-12,10,9,10,edge,1.5);
    for(const v of [-10,3,10])line(v,11,v,23,ink,1.8);
    line(-9,21,2,12,brass,2);
    g.restore();
  }
  // A wind vane of cut, patched canvas. The free end lags the mast.
  function banner(x,y,h,w,phase){
    line(x,y+2,x,y-h,ink,3.7);line(x-1,y-7,x-1,y-h,brass,1);
    g.save();g.translate(x,y-h+2);
    const a=3.3*t+phase,u=sin(a),v=sin(a-.94),z=sin(a-2.4),end=-w*(.88+.06*u);
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-12,-8*u,-24,4*v);
    g.lineTo(end,6*z-3);g.lineTo(end+7,8+7*z);g.lineTo(end-1,18+6*z);
    g.quadraticCurveTo(-28,12+8*v,0,17);g.closePath();
    g.fillStyle='#932c16';g.strokeStyle=ink;g.lineWidth=2;g.fill();g.stroke();
    line(-1,1,-16,1-4*u,'#dd753a',1.8);
    line(-7,4-u,-12,8-u,edge,3);line(-12,8-u,-6,12-u,edge,3);
    g.restore();
  }
  g.save();
  banner(339,261,57,47,.1);banner(1317,271,62,52,2.8);
  // Vent rotors on the two pressure tanks. Look through the cast iron grate.
  for(const [x,y,k,dir] of [[528,271,19,1],[1026,250,15,-1]]){
    g.save();g.translate(x,y);g.scale(k,k);
    oval(g,0,0,1,.96,ink);oval(g,0,0,.93,.9,'#966637');oval(g,0,0,.83,.80,'#241812');
    g.save();g.rotate(dir*(t*2.36+.18*sin(t*2)));
    for(let j=0;j<4;j++){
      g.beginPath();g.moveTo(.05,.01);g.lineTo(.26,-.63);g.lineTo(.69,-.31);g.lineTo(.21,.04);g.closePath();
      g.fillStyle=j%2?'#956038':'#bf8b55';g.fill();g.rotate(PI/2);
    }
    g.restore();
    line(-.86,0,.86,0,ink,.10);line(0,-.86,0,.86,ink,.09);oval(g,0,0,.21,.21,ink);oval(g,-.04,-.04,.11,.11,edge);
    g.restore();
  }
  winch(257,497,1,.08);winch(1429,441,-1,.57);
  g.restore();
 }
 function life(g,t,{sheet,ships,occ},arrival,lock=0){
  g.save();g.beginPath();g.rect(0,0,1600,900);g.clip()
  rail(g,t);machine(g,t,sheet)
  g.globalCompositeOperation='destination-out';g.drawImage(occ,0,0,1600,900)
  g.globalCompositeOperation='source-over'
  const answer=globalThis.Q21Isle?.state(g,t)
  workday(g,t);lights(g,t);if(answer)globalThis.Q21Isle.pulse(g,t,answer,coordinates.windows)
  if(lock!==null)watcher(g,t,sheet,lock,answer)
  drawTide(g,t,ships,arrival);drawCrowd(g,t);drawAir(g,t)
  g.restore()
 }
 life.quaySchedule=quay141
 life.watcher=watcher
 return life
})();

 return life
 }
 if(typeof module!=='undefined'&&module.exports)module.exports=district
 else globalThis.V10District=district
})();
