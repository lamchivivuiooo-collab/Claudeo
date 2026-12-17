const EV=[['Khủng hoảng kinh tế','Thị trường sụp đổ.',[['Gói cứu trợ (-60 vàng)',c=>{c.gold-=60;c.stab+=5}],['Mặc kệ',c=>{c.stab-=10}]]],
['Thiên tai','Lũ lụt nghiêm trọng.',[['Cứu trợ (-40)',c=>{c.gold-=40;c.stab+=4}],['Phớt lờ',c=>{c.stab-=8}]]],
['Đột phá công nghệ','Viện nghiên cứu có kết quả.',[['Đầu tư (-80)',c=>{c.gold-=80;c.tech++}],['Bán bằng sáng chế (+50)',c=>{c.gold+=50}]]],
['Biểu tình','Người dân phản đối thuế.',[['Giảm thuế 3%',c=>{c.tax=Math.max(.05,c.tax-.03)}],['Trấn áp (-5 ổn định)',c=>{c.stab-=5}]]],
['Thỏa thuận thương mại','Đối tác đề nghị hợp tác.',[['Chấp nhận (+70)',c=>{c.gold+=70}],['Từ chối',c=>{}]]],
['Khủng hoảng năng lượng','Thiếu hụt điện.',[['Xây nhà máy (-70)',c=>{c.gold-=70;c.infra++}],['Chịu đựng',c=>{c.stab-=6}]]],
['Bầu cử','Phe đối lập tăng thế lực.',[['Chiến dịch (-30)',c=>{c.gold-=30;c.stab+=6}],['Bỏ qua',c=>{c.stab-=4}]]],
['Khủng hoảng lương thực','Mất mùa.',[['Nhập khẩu (-50)',c=>{c.gold-=50}],['Dân đói (-12 ổn định)',c=>{c.stab-=12}]]]];
function event(){const e=EV[Math.random()*EV.length|0],pre=speed;speed=0;snd.warn();
modal(`<h2>${e[0]}</h2><p>${e[1]}</p>`+e[2].map((o,i)=>`<button class=b onclick="pick(${EV.indexOf(e)},${i})">${o[0]}</button>`).join(''))}
function pick(e,i){EV[e][2][i][1](S.c[S.me]);closeM();ui();snd.ok()}
