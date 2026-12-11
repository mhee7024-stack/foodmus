$(document).ready(function () {
 $('.skipMenu a').click(function(){
                  var value=0;
                  if($(this).hasClass('link1')){
                     value= $('.contentArea .story:eq(0)').offset().top;   
                  }else if($(this).hasClass('link2')){
                     value= $('.contentArea .story:eq(1)').offset().top; 
                  }else if($(this).hasClass('link3')){
                     value= $('.contentArea .story:eq(2)').offset().top; 
                  }
                  
                $("html,body").stop().animate({"scrollTop":value},500);
              });//해당 value값의 위치까지 스크롤을 부드럽게 이동
       });