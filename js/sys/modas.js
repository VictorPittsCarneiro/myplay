function modaB4() {
    var identmoda = "modab4";
    $("#"+identmoda+"Modal").modal('dispose');
     $('#moda').html("");
    var casca = `
    <div class="modal fade" id="${identmoda}Modal" tabindex="-1" aria-labelledby="${identmoda}Label" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="${identmoda}Label">New message</h5>
          <button type="button" class="close" data-dismiss="modal" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div class="modal-body">
          <form>
            <div class="form-group">
              <label for="recipient-name" class="col-form-label">Recipient:</label>
              <input type="text" class="form-control" id="recipient-name">
            </div>
            <div class="form-group">
              <label for="message-text" class="col-form-label">Message:</label>
              <textarea class="form-control" id="message-text"></textarea>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
          <button type="button" class="btn btn-primary">Send message</button>
        </div>
      </div>
    </div>
  </div>`;
  $('#moda').html(casca);
  $("#"+identmoda+"Modal").modal('show');
}

function moda2(tit, cont) {
    $("#myModal2").modal('hide');
    var tn = '<div style="margin:auto;  width:100%; height:100%; padding:10px; border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="background-color:#FFF; position:absolute; width:100%;" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '<button type="button" class="btn btn-default" data-dismiss="modal">OK</button>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);

    $("#myModal2").modal();
}

function moda(tit, cont) {

    var tn = '<div class="alert alert-success">';
    tn += "<h3>" + tit + "</h3>";
    tn += "<p></p>";
    tn += cont;
    tn += '</div>';

    $('#res_md').html(tn);
    $('#res_md').attr("hidden", "");
    $('#res_md').css("position", "absolute").css("z-index", "999999");
    $('#res_md').css("top", "50%").css("left", "40%");
    setTimeout("fmoda2()", 2000);
}

function moda2_sok(tit, cont) {
    $("#myModal2").modal('hide');
    var tn = '<div style="margin:auto;  width:100%; height:100%; padding:10px;top:0; border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="background-color:#FFF; position:absolute; width:100%;" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);

    $("#myModal2").modal({ backdrop: 'static' });
}

function moda2_conf_input(tit, cont) {
    $("#myModal2").modal('hide');
    var tn = '<div style="margin:auto; width:400px;height:400px;padding:10px;top:0; border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="background-color:#FFF; position:absolute; width:100%;" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);

    $("#myModal2").modal({ backdrop: 'static' });
}

function fmoda2() {
    $('#res_md').html("");
    $('#res_md').hide();
}

function moda2_(tit, cont) {

    var tn = '<div class="alert alert-success">';
    tn += "<h3>" + tit + "</h3>";
    tn += "<p></p>";
    tn += cont;
    tn += '</div>';

    $('#res_md').html(tn);
    $('#res_md').css("position", "absolute");
    $('#res_md').css("top", "50%").css("left", "40%");
    $('#res_md').show();

    setTimeout("fmoda2()", 2000);

}

function fmoda3() {
    $('#res_md').html("");
    $('#res_md').attr("hidden", "hidden");
}

function moda3_(tit, cont) {

    var tn = '<div class="alert alert-success">';
    tn += '<h3>' + tit + '<button style="background-color:red;left:100%" onclick="fmoda3()">X</button></h3>';
    tn += "<p></p>";
    tn += cont;
    tn += '</div>';

    $('#res_md').html(tn);
    $('#res_md').attr("hidden", "");
    $('#res_md').css("position", "absolute");
    $('#res_md').css("top", "20%").css("left", "0%");
}

function moda3(tit, cont) {

    var tn = '<div style="margin:auto;  width:100%; height:auto; padding:0px; border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '' + cont + '';

    tn += '</div>';

    $('#moda').html(tn);

    $("#myModal2").modal();
}

function moda4(tit, id) {

    var id_nm = '#' + id;
    var cont = '<iframe id="frm_modal" style="margin:auto;  width:100%; height:400px;" src="' + $(id_nm).val() + '"></iframe>';

    var tn = '<div style="margin:auto;  padding:10px; border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="background-color:#FFF; position:absolute; width:100%;" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '<button type="button" class="btn btn-default" data-dismiss="modal">OK</button>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);
    $("#myModal2").modal();
}

function moda5(tit, id) {

    var id_nm = '#' + id;
    var cont = '<img id="img_modal" width="300px" height="300px" src="' + $(id_nm).val() + '"/>';

    var tn = '<div style="margin:auto;   padding:10px; border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="background-color:#FFF; position:absolute; width:100%;" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '<button type="button" class="btn btn-default" data-dismiss="modal">OK</button>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);

    $("#myModal2").modal();
}

function moda6(tit, cont) {
    $("#myModal2").modal('hide');
    var he = $(document).height();
    var tn = '<div style="margin:auto;  width:100%; height:' + he + ';  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="rgba(255, 255, 255, 0.3); position:absolute; width:100%;height:' + he + ';" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);

    $("#myModal2").modal({ backdrop: 'static' });
}
function moda7(tit, cont) {
    $("#moda").html(cont).show().css("position", "absolute").css("margin-left", "30%").css("margin-top", "30%").css("z-index", "1");
}
function moda8(tit, cont, imgid) {
    var div = $("#" + imgid);
    var num_ = imgid.split("imgp_");
    var num = num_[1];
    var position = div.offset();
    var dtopo = position.top;
    var difer = (dtopo * 35) / 100;
    var pimg = dtopo - difer;
    console.log(pimg);
    var img = "<img onclick='fecharModa7()' src='" + cont + "' width='100%' height='100%'/>";
    img += '<div style="position:absolute;margin-top:-30%;text-align:center"><h2 style="color:black;background-color: rgba(255,255,255,0.7);max-width:auto">' + IMGSLISTAL[num] + '</h2>';
    img += '<h3 style="color:black;background-color: rgba(255,255,255,0.7);max-width:auto">' + IMGSLISTAD[num] + '</h3></div>';
    $("#moda").html(img).show().css("position", "absolute").css("margin-left", "5%").css("margin-top", pimg).css("z-index", "1");
}
function fecharModa7() {
    $("#moda").hide();
}
function b3tob4() {
    // $('#stylebootstreep').html('<link href="css/bootstrap.css" rel="stylesheet"><link href="js/plugins/bootstrap/css/bootstrap.css" rel="stylesheet">');
    // $('#jsbootstreep').html('<script type="text/javascript" src="js/plugins/bootstrap/js/bootstrap.js"></script>');
    $('#moda').html('');
    $('.modal-backdrop').remove();
    setTimeout(function () {
        $('body').css('overflow', 'auto');
    }, 2000)
}
function  moda9(tit, cont) {
    var identmoda = "modab4";
    // $("#"+identmoda+"Modal").modal('dispose');
     $('#moda').html("");
    var casca = `
    <div class="modal fade container-fluid" id="${identmoda}Modal" tabindex="-1" aria-labelledby="${identmoda}Label" aria-hidden="true" style="margin:auto;  width:100%; height:100%;  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="${identmoda}Label">${tit}</h5>
          <button type="button" class="close" data-dismiss="modal" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div class="modal-body">
         ${cont}
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-dismiss="modal">OK</button>
        </div>
      </div>
    </div>
  </div>`;
  $('#moda').html(casca);
  $("#"+identmoda+"Modal").modal('show');
}
function moda9_(tit, cont) {
    $('#stylebootstreep').html('<link href="css/bootstrap.css" rel="stylesheet"><style>.modal-backdrop.in{opacity:0.98 !important}</style>');
    $('#jsbootstreep').html('<script type="text/javascript" src="js/plugins/jquery/bootstrap.js"></script>');
    //$("#myModal2").modal('hide');
    $('body').hide();
    var he = $(document).height();
    var tn = '';
    tn += '<div style="margin:auto;  width:100%; height:100%;  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666" class="modal fade" id="myModal2" tabindex="-1" role="dialog" aria-labelledby="..." aria-hidden="true">';

    tn += '<div class="modal-dialog"  style="rgba(255, 255, 255, 0.3); position:absolute; width:100%;height:100%;" >';

    tn += '<div class="modal-content">';

    tn += '<div class="modal-header">';

    tn += '<h4 class="modal-title" id="myModalLabel">' + tit + '</h4>';

    tn += '</div>';

    tn += '<div class="modal-body">';

    tn += cont;

    tn += '</div>';

    tn += '<div class="modal-footer">';

    tn += '<button type="button"  class="btn btn-default" data-dismiss="modal" onclick="b3tob4()">OK</button>';


    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    tn += '</div>';

    $('#moda').html(tn);
    setTimeout(function () {
        $("#myModal2").hide();
        $("#myModal2").modal();
        // $('.modal-open').attr("style","position: absolute;width: 100%;height: 100%;rgba(255, 255, 255, 0.9) !important");
        $("#myModal2").show();
        $('body').show();
    }, 2000)


}

function print_moda(){
  $('#btns_print').hide();
  window.print();
  setTimeout(function(){
    $('#btns_print').show();

  },3000)
}
function fec_p(){
  $("#cabecalho").show();
  $("#abas").show();
  $("#corpo").show();
}
function quit11(){
  var identmoda = "modab4";
  $("#"+identmoda+"Modal").html("");
  $('#moda').html("").hide();
  $('.modal-backdrop').remove();
  $('body').removeClass("modal-open");
}
function quit12(){
  var identmoda = "modab4";
  $("#"+identmoda+"Modal").html("");
  $('#moda').html("").hide();
  $('.modal-backdrop').remove();
  $('body').removeClass("modal-open");
}
function  moda11(tit, cont) {
  var identmoda = "modab4";
  // $("#"+identmoda+"Modal").modal('dispose');
   $('#moda').html("").show();
  var casca = `
  <div class="modal fade " id="${identmoda}Modal" tabindex="-1" aria-labelledby="${identmoda}Label" aria-hidden="true" style="margin:auto;  width:100%; height:100%;  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666">
  <div class="">
    <div class="modal-content">
      <div class="modal-header" id="btns_print">
        <h5 class="modal-title" id="${identmoda}Label">${tit}</h5>
          
      </div>
      <div class="modal-body" id="div_exp_print">
       ${cont}
      </div>
      <div class="modal-footer" style="background-color:#fff">
          <button type="button" style="margin-left:21%;margin-right:20%" class="btn btn-warning form-control" data-dismiss="modal" onclick="quit11()"><i class="fa fa-mail-reply"></i>&nbsp;<b>Voltar</p></button>
        </div>
    </div>
  </div>
</div>`;
$('#moda').html(casca);
$("#"+identmoda+"Modal").modal('show');

// $("#cabecalho").hide();
// $("#abas").hide();
// $("#corpo").hide();

}

function  moda10(tit, cont) {
  var identmoda = "modab4";
  // $("#"+identmoda+"Modal").modal('dispose');
   $('#moda').html("");
  var casca = `
  <div class="modal fade " id="${identmoda}Modal" tabindex="-1" aria-labelledby="${identmoda}Label" aria-hidden="true" style="margin:auto;  width:100%; height:100%;  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666">
  <div class="">
    <div class="modal-content">
      <div class="modal-header" id="btns_print">
        <h5 class="modal-title" id="${identmoda}Label">${tit}</h5>
        <button class="btn btn-primary" onclick="print_moda()"><i class="fa fa-print"></i></button> 
        <button type="button" class="btn btn-secondary" data-dismiss="modal" onclick="fec_p()">Fechar</button>
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body" id="div_exp_print">
       ${cont}
      </div>
      <div class="modal-footer">
        
      </div>
    </div>
  </div>
</div>`;
$('#moda').html(casca);
$("#"+identmoda+"Modal").modal('show');

$("#cabecalho").hide();
$("#abas").hide();
$("#corpo").hide();

}

function  moda12(tit, cont) {
  var identmoda = "modab4";
  // $("#"+identmoda+"Modal").modal('dispose');
   $('#moda').html("");
  var casca = `
  <div class="modal fade container-fluid" id="${identmoda}Modal" tabindex="-1" aria-labelledby="${identmoda}Label" aria-hidden="true" style="margin:auto;  width:100%; height:100%;  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666">
  <div class="modal-dialog" style="width:100%;">
    <div class="modal-content" >
      <div class="modal-header">
        <h5 class="modal-title" id="${identmoda}Label">${tit}</h5>
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
       ${cont}
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal" onclick="quit12()">OK</button>
      </div>
    </div>
  </div>
</div>`;
$('#moda').html(casca).show();
$("#"+identmoda+"Modal").modal('show');
}

function  moda13(tit, cont) {
  var identmoda = "modab4";
  // $("#"+identmoda+"Modal").modal('dispose');
   $('#moda').html("").show();
  var casca = `
  <div class="modal fade " id="${identmoda}Modal" tabindex="-1" aria-labelledby="${identmoda}Label" aria-hidden="true" style="margin:auto;  max-width:750px !important; height:100%;  border-radius:10px; border:2px solid #999; box-shadow:0px 0px 2px 2px #666666">
  <div class="">
    <div class="modal-content">
      <div class="modal-header" id="btns_print">
        <h5 class="modal-title" id="${identmoda}Label">${tit}</h5>
         
        </button>
      </div>
      <div class="modal-body" id="div_exp_print">
       ${cont}
      </div>
      <div class="modal-footer" style="background-color:#fff">
          <button type="button" class="btn btn-secondary" data-dismiss="modal" onclick="quit13()">Fechar</button>
        </div>
    </div>
  </div>
</div>`;
$('#moda').html(casca);
$("#"+identmoda+"Modal").modal('show');

// $("#cabecalho").hide();
// $("#abas").hide();
// $("#corpo").hide();

}