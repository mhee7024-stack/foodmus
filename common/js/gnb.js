
$(document).ready(function() {

    //2depth 메뉴 호버시 여닫기
    $('.dropdownmenu').hover(
        function(){ 
            $('.dropdownmenu .menu ul').fadeIn('fast',function(){$(this).stop();});
	        $('#headerArea').animate({height:270},'fast').clearQueue();
        },function(){
	        $('.dropdownmenu .menu ul').fadeOut('fast');
            $('#headerArea').animate({height:156},'fast').clearQueue();
        });
            
    
       //1depth메뉴 효과
        $('.dropdownmenu .menu').hover(
          function() { 
	        $('.depth1', this).animate({top:-20},'fast').clearQueue();
        },function() {
	      $('.depth1', this).animate({top:0},'fast').clearQueue();
        });
    
        //tab 처리

          $('.dropdownmenu .menu .depth1').on('focus', function () {        $('.dropdownmenu .menu ul').slideDown('fast');
              $('#headerArea').animate({height:270},'fast').clearQueue();
          });

         $('.dropdownmenu .m5 li:last').find('a').on('blur', function () {        
              $('ul.dropdownmenu li.menu ul').slideUp('fast');
              $('#headerArea').animate({height:156},'fast').clearQueue();
         });
    
});

