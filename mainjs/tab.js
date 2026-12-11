
$(document).ready(function(){
  var cnt=3; //탭의개수 ***
  $('.tabs .contlist:eq(0)').show();  //첫번째 탭 내용 보여라
  $('.tabs .tab1').css('background','#64a831').css('color','#fff').css('font-weight','bold'); //첫번째 탭 활성화
    
  $('.tabs .tab').each(function (index) { //index=0,1,2....
    $(this).click(function(){    //각각의 탭메뉴를 클릭하면 
	  $(".tabs .contlist").hide(); //모든 내용을 안보이게
	  $(".tabs .contlist:eq("+index+")").show();//클릭한 탭에 해당 내용만 보여라
	  
        for(var i=1;i<=cnt;i++){ //1,2,3
            
           $('.tab'+i).css('background','#fff').css('color','#397a0a').css('font-weight','normal');
      }  //모든 탭메뉴를 비활성화
      $(this).css('background','#64a831').css('color','#fff').css('font-weight','bold');//클릭한 해당 탭메뉴만 활성화
    });
  });
    });