// 푸드머스 반응형 보완 (2026): 1099px 이하에서 쓰는 햄버거 메뉴
$(document).ready(function () {
    var $body = $('body');
    var $btn = $('<button type="button" class="nav-toggle" aria-controls="gnb" aria-expanded="false" aria-label="메뉴 열기">' +
        '<span></span></button>');
    $('#headerArea .headerInner').append($btn);

    function setOpen(open) {
        $body.toggleClass('nav-open', open);
        $btn.attr('aria-expanded', open ? 'true' : 'false');
        $btn.attr('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }

    $btn.on('click', function () {
        setOpen(!$body.hasClass('nav-open'));
    });

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape' && $body.hasClass('nav-open')) {
            setOpen(false);
            $btn.focus();
        }
    });

    // 넓은 화면으로 돌아가면 닫힌 상태로 되돌린다
    $(window).on('resize', function () {
        if (window.innerWidth >= 1100 && $body.hasClass('nav-open')) setOpen(false);
    });
});
