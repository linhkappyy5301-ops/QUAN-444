// Storyboards only. Owned branches, combat and the ledger stay untouched.
// Each pair follows QBranch992.trees. Keep the live name and full description
// as the source of truth, even for heroes registered later by the Epic kit.
(()=>{
 'use strict';
 const G=globalThis;
 // count = beats, targets = enemies on screen including the primary victim.
 // marked describes the opening pose. form 1 starts transformed; q transforms
 // during the scene. The condensed numbers are labels, never damage inputs.
 const cue=(action,consequence,tag,amount,trigger,result,extra)=>({
  action,consequence,tag,amount,trigger,result,
  count:1,targets:1,marked:'',form:0,range:'',...extra
 });
 const set=[
  [ // QUÁI! lêDUY
   cue('attack','dot','bleed','35%','Đánh thường trúng','Chảy máu 3 giây',{count:3}),
   cue('dash','rush','rush','LAO','Đánh từ xa trên đất','Lao sát quái rồi vồ',{range:'far'}),
   cue('hurt','counter','spike','150%','Bị đánh trúng','Phản đòn kẻ gần nhất',{range:'near'}),
   cue('burst','stun','stun','+50%','Đòn thứ ba','+50% · Choáng 1 giây',{count:3}),
   cue('combo','mark','bite','+60%','U hoặc I khắc dấu 6 giây','Đánh thường +60% · Hồi 2% máu',{count:2}),
   cue('u','cooldown','recover','+20 EN','Dùng U hoặc I','Hồi chiêu −30% · +20 EN'),
   cue('kill','heal','drain','+5%','Hạ một địch','Hồi 5% máu tối đa',{marked:'low'}),
   cue('fatal','revive','last','1 HP','Lần đầu mất hết máu','Còn 1 HP · Bất tử 2 giây'),
   cue('q','power','beast','+30%','Hóa Quái','+5 giây · +30% sát thương'),
   cue('kill','execute','execute','HẠ GỤC','Quái thường ≤15% máu','Kết liễu ngay',{marked:'low'})
  ],
  [ // Khứa Dũng
   cue('burst','stun','flash','0,5 s','Ảnh thứ tư trúng đích','Chớp sáng gây choáng',{count:4,targets:3}),
   cue('attack','energy','energy','+4 EN','Chụp trúng quái','Hồi 4 EN mỗi ảnh'),
   cue('burst','haste','mark','−35%','Đánh liên tục','Chờ làm mới dấu giảm 35%',{count:3}),
   cue('hurt','counter','flash','1 s','Bị đánh trúng','Choáng quanh Dũng 1 giây',{targets:3,range:'near'}),
   cue('summon','summon','pet','+4 s','U · Gọi dị thể','Ở lại +4 giây · Hồi 1% máu/giây'),
   cue('u','shield','shield','3 s','Dùng chiêu tốn EN','Khiên 3 giây · Đỡ 1 đòn'),
   cue('attack','power','mark','+35%','Đánh quái có dấu','+35% sát thương',{marked:'mark'}),
   cue('kill','spread','mark','+10 HP','Hạ quái có dấu','+10 HP · Dấu lan sang 2 địch',{marked:'mark',targets:3}),
   cue('summon','power','pack','+75%','Có dị thể hỗ trợ','Đòn hỗ trợ mạnh thêm 75%',{marked:'pet'}),
   cue('attack','chain','photo','45%','Chụp trúng quái','Chụp thêm quái thứ hai',{targets:2})
  ],
  [ // Phương Linh
   cue('burst','chain','arrow','50%','Mũi tên thứ ba trúng','Tách thêm 2 mũi tên',{count:3,targets:3}),
   cue('burst','haste','rapid','−18%','Bắn liên tiếp','Chờ bắn ngắn hơn 18%',{count:3}),
   cue('attack','power','far','+35%','Bắn từ 180 đơn vị','+35% sát thương',{range:'far'}),
   cue('hurt','freeze','ice','−20%','Bị đánh trúng','Đòn nhận −20% · Đóng băng',{range:'near'}),
   cue('kill','spread','ice','+45%','Hạ quái bị đóng băng','Băng nổ lan ra xung quanh',{marked:'ice',targets:3}),
   cue('hurt','counter','reflect','×3','Khiên chặn đòn','Bắn trả 3 mũi pha lê',{marked:'shield',targets:3}),
   cue('u','heal','heal','+10%','Dùng chiêu tốn EN','Hồi 10% máu tối đa'),
   cue('u','cooldown','cooldown','−24%','Ra chiêu','Hồi chiêu giảm 24%'),
   cue('burst','freeze','ice','1,5 s','Bắn trúng cùng địch 3 lần','Đóng băng 1,5 giây',{count:3}),
   cue('attack','cooldown','cooldown','−0,6 s','Bắn trúng quái','U và I hồi sớm 0,6 giây')
  ],
  [ // Thiện Tori
   cue('attack','chain','knife','60%','Phi dao trúng','Dao nảy sang địch gần',{targets:2}),
   cue('burst','haste','rapid','−18%','Phi dao liên tiếp','Chờ phi dao ngắn hơn 18%',{count:3}),
   cue('attack','stun','mark','+27%','Đánh quái có dấu','+27% · Khựng 0,3 giây',{marked:'mark'}),
   cue('attack','energy','mark','+4 EN','Đánh quái có dấu','Hồi 4 EN',{marked:'mark'}),
   cue('u','energy','energy','+12 EN','Dùng chiêu tốn EN','Hoàn 12 EN'),
   cue('hurt','counter','knife','×2','Bị đánh trúng','Phản đòn bằng 2 dao',{count:2,range:'near'}),
   cue('attack','power','low','+36%','Quái còn ≤40% máu','+36% sát thương',{marked:'low'}),
   cue('kill','heal','mark','+12 HP','Tự hạ quái có dấu','Hồi 12 HP',{marked:'mark'}),
   cue('u','power','veil','+42%','U · Ẩn mình','+42% trong 3 giây'),
   cue('i','dodge','dodge','1,5 s','I · Xuyên ảnh','Miễn sát thương 1,5 giây')
  ],
  [ // Lâm Di Khang
   cue('attack','dot','burn','35%','Bướm trúng địch','Cháy 3 giây',{count:3}),
   cue('burst','haste','rapid','−18%','Phóng bướm liên tiếp','Chờ phóng bướm giảm 18%',{count:3}),
   cue('attack','power','curse','+30%','Đánh quái dính bướm','+30% sát thương',{marked:'curse'}),
   cue('hurt','counter','curse','−16%','Bị đánh trúng','Đòn nhận −16% · Địch cháy',{range:'near'}),
   cue('u','power','fire','+42%','U · Lên đèn','Đòn trực tiếp +42%'),
   cue('u','heal','heal','+12 HP','U · Lên đèn','Hồi 12 HP'),
   cue('summon','power','zombie','+90%','I · Gọi xác','Xác sống +90% sát thương'),
   cue('hurt','guard','zombie','−32%','Có xác sống hỗ trợ','Giảm 32% sát thương nhận',{marked:'pet'}),
   cue('attack','cooldown','curse','−0,7 s','Đánh quái dính bướm','U và I hồi sớm 0,7 giây',{marked:'curse'}),
   cue('kill','spread','curse','+12 HP','Hạ quái dính bướm','+12 HP · Bướm lan sang 2 địch',{marked:'curse',targets:3})
  ],
  [ // Dacol
   cue('attack','dot','poison','35%','Nanh Bạc trúng','Trúng độc 3 giây',{count:3}),
   cue('burst','haste','rapid','−18%','Bắn Nanh Bạc liên tiếp','Chờ bắn ngắn hơn 18%',{count:3}),
   cue('attack','power','fang','+27%','Giữ 3 dấu Nanh Bạc','+9% mỗi dấu · Tối đa +27%',{marked:'fang'}),
   cue('hurt','guard','fang','−1 dấu','Giữ dấu khi bị đánh','Mất 1 dấu · Chặn cả đòn',{marked:'fang'}),
   cue('u','energy','energy','+8 EN','Dùng chiêu tốn EN','Hoàn 8 EN'),
   cue('u','cooldown','cooldown','−23%','Dùng U hoặc I','Hồi chiêu giảm 23%'),
   cue('i','power','bind','+60%','I với 3 dấu Nanh Bạc','Siết Bóng mạnh thêm 60%',{marked:'fang'}),
   cue('i','heal','bind','+18 HP','I dùng 3 dấu Nanh Bạc','Hồi 6 HP mỗi dấu',{marked:'fang'}),
   cue('attack','power','veil','+50%','Đánh khi ẩn thân','+50% sát thương',{marked:'veil'}),
   cue('i','shield','shield','4 s','I · Siết Bóng','Khiên 4 giây · Đỡ 1 đòn',{marked:'fang'})
  ],
  [ // Bé Hồng
   cue('attack','energy','energy','+2 EN','Đánh trúng quái','Hồi 2 EN mỗi lần'),
   cue('attack','power','far','+26%','Xa hơn 160 đơn vị','+26% sát thương',{range:'far'}),
   cue('hurt','guard','guard','−18%','Bị đánh trúng','Giảm 18% sát thương nhận'),
   cue('u','energy','chair','+6 EN','U · Chừa chỗ','Hoàn 6 EN'),
   cue('u','heal','chair','+4%','U · Chừa chỗ','Hồi 4% máu tối đa'),
   cue('i','shield','shield','2 s','I · Cắn bóng','Khiên 2 giây · Đỡ 1 đòn'),
   cue('attack','power','low','+35%','Quái còn dưới 40% máu','+35% sát thương',{marked:'low'}),
   cue('kill','cooldown','cooldown','−1 s','Tự hạ dị thể','U và I hồi sớm 1 giây',{marked:'low'}),
   cue('attack','power','jaw','+35%','Đánh khi đang mở hàm','+35% sát thương',{form:1}),
   cue('q','heal','jaw','+25%','Q · Mở hàm','Hồi 25% máu và 45 EN')
  ],
  [ // BRINGHEAVENTOYOU
   cue('attack','power','near','+25%','Gần hơn 130 đơn vị','+25% sát thương',{range:'near'}),
   cue('attack','energy','energy','+2 EN','Đánh trúng quái','Hồi 2 EN mỗi lần'),
   cue('u','energy','music','+8 EN','Dùng U hoặc I','Hoàn 8 EN'),
   cue('hurt','guard','guard','−17%','Bị đánh trúng','Giảm 17% sát thương nhận'),
   cue('u','heal','music','+7%','U · Đặt bè','Hồi ngay 7% máu'),
   cue('i','shield','shield','3 s','I · Đàn rơi','Khiên 3 giây · Đỡ 1 đòn'),
   cue('attack','power','air','+32%','Đánh khi bay','+32% sát thương'),
   cue('kill','cooldown','cooldown','−1,2 s','Tự hạ dị thể','U và I hồi sớm 1,2 giây',{marked:'low'}),
   cue('attack','heal','mask','+2%','Đeo mặt nạ đánh trúng','Hồi 2% máu mỗi lần',{form:1}),
   cue('attack','power','mask','+35%','Đánh khi đeo mặt nạ','+35% sát thương',{form:1})
  ],
  [ // U Nhi starts. An takes the lead in the second form.
   cue('attack','energy','energy','+3 EN','Đánh thường trúng','Hồi 3 EN mỗi đòn'),
   cue('attack','power','near','+24%','Gần hơn 140 đơn vị','+24% sát thương',{range:'near'}),
   cue('hurt','guard','guard','−16%','Bị đánh trúng','Giảm 16% sát thương nhận'),
   cue('u','energy','moon','+6 EN','Dùng U hoặc I','Hoàn 6 EN'),
   cue('u','heal','moon','+6%','U · Trăng giả','Hồi 6% máu tối đa'),
   cue('i','shield','shield','3 s','I · Tòa tháp','Khiên 3 giây · Đỡ 1 đòn'),
   cue('attack','power','mark','+30%','Đánh quái có dấu','+30% sát thương',{marked:'mark'}),
   cue('kill','cooldown','cooldown','−1 s','Tự hạ dị thể','U và I hồi sớm 1 giây',{marked:'low'}),
   cue('attack','power','an','+30%','An xuất chiến','+30% sát thương',{form:1}),
   cue('ult','power','film','+40%','L · Director’s Cut','Tuyệt chiêu mạnh thêm 40%',{count:4})
  ],
  [ // Giấc Mơ Có Thật
   cue('attack','energy','energy','+3 EN','Đánh thường trúng','Hồi 3 EN mỗi đòn'),
   cue('attack','power','far','+24%','Đánh từ 140 đơn vị','+24% sát thương',{range:'far'}),
   cue('hurt','guard','guard','−16%','Bị đánh trúng','Giảm 16% sát thương nhận'),
   cue('u','energy','meteor','+6 EN','Dùng U hoặc I','Hoàn 6 EN',{count:3}),
   cue('u','heal','meteor','+6%','U · Hú sao băng','Hồi 6% máu tối đa',{count:3}),
   cue('i','shield','shield','3 s','I · Sóng thạch','Khiên 3 giây · Đỡ 1 đòn'),
   cue('attack','power','low','+32%','Quái còn dưới 40% máu','+32% sát thương',{marked:'low'}),
   cue('kill','cooldown','cooldown','−1 s','Tự hạ dị thể','U và I hồi sớm 1 giây',{marked:'low'}),
   cue('attack','power','spirit','+30%','Đánh ở dạng Tâm Linh','+30% sát thương',{form:1}),
   cue('ult','power','meteor','+40%','L · Mưa sao băng','Tuyệt chiêu mạnh thêm 40%',{count:5})
  ]
 ];
 function get(hero,tier,side){
  if(!Number.isInteger(hero)||hero<0||hero>=set.length||!Number.isInteger(tier)||tier<0||tier>=5||(side!==0&&side!==1))return null;
  const branch=G.QBranch992?.trees?.[hero]?.[tier]?.[side];
  if(!branch)return null;
  return {hero,tier,side,name:branch.name,desc:branch.desc,...set[hero][tier*2+side]};
 }
 G.QMoTa1438=Object.freeze({get});
})();
