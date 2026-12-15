// 푸드머스 반응형 보완 (2026)
// 화면 폭이 768px보다 좁으면(휴대폰, 또는 PC에서 창을 줄였을 때) 모바일 버전으로 넘긴다.
(function () {
    var MAP = {
        'index.html': 'index.html',
        // 모바일 버전 구성: 회사소개(MISSION & VISION=sub1_1, 오시는길=sub1_2)
        'sub1/sub1_1.html': 'sub1_1.html', 'sub1/sub1_2.html': 'sub1_1.html',
        'sub1/sub1_3.html': 'sub1_1.html', 'sub1/sub1_4.html': 'sub1_2.html',
        'sub2/sub2_1.html': 'sub2_1.html', 'sub2/sub2_2.html': 'sub2_2.html',
        'sub3/sub3_1.html': 'sub3_1.html', 'sub3/sub3_2.html': 'sub3_2.html', 'sub3/sub3_3.html': 'sub3_2.html',
        'sub4/sub4_2.html': 'sub4_1.html', 'sub4/sub4_3.html': 'sub4_2.html',
        'sub5/sub5_2.html': 'index.html'
    };
    var mq = window.matchMedia('(max-width: 767px)');

    function target() {
        var m = location.pathname.match(/foodmus\/(.*)$/);
        var page = m ? (m[1] || 'index.html') : 'index.html';
        var mobilePage = MAP[page] || 'index.html';
        var depth = page.indexOf('/') > -1 ? '../' : '';
        return depth + 'mobile/' + mobilePage;
    }

    // 모바일 버전의 "PC버전" 링크(?pc=1)로 들어오면 이번 방문 동안은 넘기지 않는다
    var KEY = 'foodmus-pc';
    try {
        if (/[?&]pc=1(&|$)/.test(location.search)) sessionStorage.setItem(KEY, '1');
    } catch (e) {}
    function wantsPc() {
        try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return /[?&]pc=1/.test(location.search); }
    }

    function check() {
        if (mq.matches && !wantsPc()) {
            var match = location.pathname.match(/foodmus\/(.*)$/);
            var page = match ? (match[1] || 'index.html') : 'index.html';
            try {
                sessionStorage.setItem('foodmus-auto-mobile', JSON.stringify({
                    desktop: page, mobile: MAP[page] || 'index.html'
                }));
            } catch (e) {}
            location.replace(target());
        }
    }

    check();
    if (mq.addEventListener) mq.addEventListener('change', check);
    else if (mq.addListener) mq.addListener(check);
})();
