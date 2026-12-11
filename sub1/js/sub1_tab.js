
$(document).ready(function(){
  var cnt=2; //탭의개수 ***
  $('.contlist:eq(0)').show();  //첫번째 탭 내용 보여라
  $('.tab1').css('color','#64a831').css('border-color','#64a831'); //첫번째 탭 활성화
    
  $('.depth .tab').each(function (index) { //index=0,1,2....
    $(this).click(function(){    //각각의 탭메뉴를 클릭하면 
	  $(".contlist").hide(); //모든 내용을 안보이게
	  $(".contlist:eq("+index+")").show();//클릭한 탭에 해당 내용만 보여라
	  
        for(var i=1;i<=cnt;i++){ //1,2,3
            
           $('.tab'+i).css('color','#999').css('border-color','#999');
      }  //모든 탭메뉴를 비활성화
      $(this).css('color','#64a831').css('border-color','#64a831');//클릭한 해당 탭메뉴만 활성화
    });
  });
    });