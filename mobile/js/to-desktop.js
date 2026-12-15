(function () {
    var key = 'foodmus-auto-mobile';
    var query = window.matchMedia('(max-width: 767px)');
    var pages = {
        'index.html': 'index.html',
        'sub1_1.html': 'sub1/sub1_2.html',
        'sub1_2.html': 'sub1/sub1_4.html',
        'sub2_1.html': 'sub2/sub2_1.html',
        'sub2_2.html': 'sub2/sub2_2.html',
        'sub3_1.html': 'sub3/sub3_1.html',
        'sub3_2.html': 'sub3/sub3_2.html',
        'sub4_1.html': 'sub4/sub4_2.html',
        'sub4_2.html': 'sub4/sub4_3.html'
    };

    function check() {
        var origin;
        try { origin = JSON.parse(sessionStorage.getItem(key) || 'null'); }
        catch (error) { return; }
        if (query.matches || !origin) return;

        var page = location.pathname.split('/').pop() || 'index.html';
        var target = page === origin.mobile ? origin.desktop : (pages[page] || 'index.html');
        try { sessionStorage.removeItem(key); } catch (error) {}
        location.replace('../' + target);
    }

    check();
    if (query.addEventListener) query.addEventListener('change', check);
    else if (query.addListener) query.addListener(check);
})();
