
$(document).ready(function () {
            
      $('.topMove').hide();//탑버튼 안보여라

     $(window).on('scroll',function(){ //스크롤이  이동되면 발생하는 이벤트
          var scroll = $(window).scrollTop();
         //스크롤의 거리를 계산한다

          if(scroll>910){
              $('.topMove').fadeIn('slow');
          }else{
              $('.topMove').fadeOut('fast');
          }
     });//스크롤의 거리에 따른 탑메뉴의 show/hide

      $('.topMove').click(function(){
          //탑버튼 클릭시 상단으로 스르륵 이동합니다.

         $("html,body").stop().animate({"scrollTop":0},500); 
      });
    });