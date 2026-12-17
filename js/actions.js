// ---- actions
const act={
tax(d){const c=S.c[S.me];c.tax=Math.max(.05,Math.min(.6,c.tax+d))},
buy(k){const c=S.c[S.me];if(c.gold<U[k][1])return log('Không đủ vàng',1);c.gold-=U[k][1];c.army[k]++;snd.ok()},
sell(k){const c=S.c[S.me];if(c.army[k]>0){c.army[k]--;c.gold+=U[k][1]*.3}},
up(t){const c=S.c[S.me],cost=t==='tech'?100*(c.tech+1):70*(c.infra+1);if(c.gold<cost)return log('Không đủ vàng',1);c.gold-=cost;t==='tech'?c.tech++:c.infra++;snd.ok()},
attack(){const o=S.own[sel];if(o===S.me)return;if(allied(S.me,o))return log('Đây là đồng minh');if(truce(S.me,o))return log('Đang đình chiến');launch(S.me,sel,.7)||log('Không có quân!',1)},
ally(){const o=S.own[sel];if(rel(S.me,o)>=20||rnd()<.2){S.al[rk(S.me,o)]=S.al[rk(o,S.me)]=1;log('Liên minh với '+W[o].n);snd.win()}else log(W[o].n+' từ chối (quan hệ thấp)',1)},
trade(){const o=S.own[sel],c=S.c[S.me];addRel(S.me,o,15);c.gold+=30;S.c[o].gold+=30;log('Hiệp định thương mại với '+W[o].n);snd.ok()},
aid(){const o=S.own[sel],c=S.c[S.me];if(c.gold<40)return;c.gold-=40;S.c[o].gold+=40;addRel(S.me,o,25);snd.ok()},
sanc(){const o=S.own[sel];S.c[o].stab-=5;addRel(S.me,o,-30);log('Trừng phạt '+W[o].n)},
peace(){const o=S.own[sel];if(rel(S.me,o)>-60||rnd()<.5){S.truce[rk(S.me,o)]=S.truce[rk(o,S.me)]=S.day+120;addRel(S.me,o,30);log('Đình chiến 120 ngày với '+W[o].n);snd.ok()}else log('Bị từ chối',1)}};
