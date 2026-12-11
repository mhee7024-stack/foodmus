$(document).ready(function () {
 $('.depth a').click(function(){
                  var value=0;
                  if($(this).hasClass('cl1')){
                     value= $('.contentArea .sr:eq(0)').offset().top;   
                  }else if($(this).hasClass('cl2')){
                     value= $('.contentArea .sr:eq(1)').offset().top; 
                  }
                $("html,body").stop().animate({"scrollTop":value},500);
              });//해당 value값의 위치까지 스크롤을 부드럽게 이동
       });