$(document).ready(function () {
 $('.skipMenu a').click(function(){
                  var value=0;
                  if($(this).hasClass('link1')){
                     value= 930;   
                  }else if($(this).hasClass('link2')){
                     value= 1410; 
                  }else if($(this).hasClass('link3')){
                     value= 2050; 
                  }
                  
                $("html,body").stop().animate({"scrollTop":value},500);
              });//해당 value값의 위치까지 스크롤을 부드럽게 이동
    /*
       $(window).on('scroll',function(){
            var scroll = $(window).scrollTop();
            //스크롤top의 좌표를 담는다

            console.log(scroll);
            //스크롤 좌표의 값을 찍는다.  
    
    
       });
       */
 });