$(function () {
    var $header = $('#headerArea');
    var $menu = $('.dropdownmenu');
    var $submenus = $menu.find('.menu ul');
    var desktop = window.matchMedia('(min-width: 1100px)');

    function openMenu() {
        if (!desktop.matches) return;
        $submenus.stop(true, true).fadeIn('fast');
        $header.stop(true, true).animate({height: 270}, 'fast');
    }

    function closeMenu() {
        if (!desktop.matches) return;
        $submenus.stop(true, true).fadeOut('fast');
        $header.stop(true, true).animate({height: 156}, 'fast');
    }

    $menu.on('mouseenter focusin', openMenu);
    $header.on('mouseleave', function () {
        if (!$menu.find(':focus').length) closeMenu();
    });
    $menu.on('focusout', function () {
        setTimeout(function () {
            if (!$menu.find(':focus').length && !$header.is(':hover')) closeMenu();
        }, 0);
    });
    function resetAtBreakpoint() {
        $header.stop(true, true).css('height', '');
        $submenus.stop(true, true).css('display', '');
    }
    if (desktop.addEventListener) desktop.addEventListener('change', resetAtBreakpoint);
    else if (desktop.addListener) desktop.addListener(resetAtBreakpoint);

    $menu.find('.menu').hover(
        function () { $('.depth1', this).stop(true, true).animate({top: -20}, 'fast'); },
        function () { $('.depth1', this).stop(true, true).animate({top: 0}, 'fast'); }
    );
});
