var c_abas = parseInt("0");
var abas_a = Array();
var ab = Array();
var ad = Array();

function vazio_pad(v) {
    if ((v == undefined) || (v = null)) {
        return "";
    } else {
        return v;
    }
}
function set_reload_cook(urlkt,tk){
    var date = new Date();
    var minutes = 240;
    date.setTime(date.getTime() + (minutes * 60 * 1000));
    $.cookie(urlkt + "l", tk, { expires: date, secure: false });
}
function adicional(aba) {
    var vali = "false";
    var aba_vali;
    for (var x = 0; x < ab.length; x++) {
        if (aba == ab[x]) {
            vali = "true";
            aba_vali = x;
        }
    }
    if (vali == "true") {
        $('#adicional').html(ad[aba_vali]);
    }

}

function mais_abas(conteudo, titulo) {
    adicional(titulo);
    if ((titulo == "Minha Area")||(titulo == "Ocorrência")) {
        var aba = '<span id="btf' + c_abas + '" class="btn btn-default btn-default_act"><button onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\')" class="btn btn-default" id="titulo' + c_abas + '">' + titulo + '</button></span>';
    } else {
        var aba = '<span id="btf' + c_abas + '" class="btn btn-default btn-default_act"><button onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\')" class="btn btn-default" id="titulo' + c_abas + '">' + titulo + '</button><button class="btn btn-danger" style="width:25px;height:25px;padding:0px" onclick="f_abas(' + c_abas + ')"  >X</button></span>';
    }
    var tn = '<div style="display:flex;flex-wrap:wrap" id="corpo' + c_abas + '">';
    tn += '' + conteudo + '';
    tn += '</div>';
    var tm_arr = abas_a.length;
    var existe = false;
    for (var x = 0; x < tm_arr; x++) {
        if (abas_a[x] != null) {
            var nm_div = "#titulo" + abas_a[x];
            if (titulo == $(nm_div).text()) {
                existe = true;
                seleciona_aba(abas_a[x], $(nm_div).text());
            }
        }
    }
    if (existe == false) {
        $('#abas').append(aba);
        $('#principal').append(tn);
        for (var x = 0; x < (tm_arr+1); x++) {
            if (abas_a[x] != null) {
                var nm_div = "#corpo" + abas_a[x];
                $(nm_div).css("display", "none");
                var sele_titulo = '#btf' + abas_a[x];
                $(sele_titulo).removeClass("btn-default_act");
            }
            if(tm_arr == -2){
                var sele_titulo = '#btf' + abas_a[x];
                $(sele_titulo).addClass("btn-default_act");
            }
        }
        abas_a[tm_arr] = c_abas;
        c_abas++;
    }
    // }
}

function mais_abas2(conteudo, titulo, f) {
    adicional(titulo);
    // if (f == "2") {
    //     var aba = '<button class="btn btn-default col col-{breakpoint}-auto" style="width:100%;padding-inline:1%;border-color:white;border-radius:10px;border-width:thin" id="btf' + c_abas + '" onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\'),inicia_aba('+c_abas+')" id="titulo' + c_abas + '">' + titulo + '</button>';
    // } else {
    //     var aba = '<button class="btn btn-default col col-{breakpoint}-auto" style="margin-bottom:0px !important;width:100%;padding-inline:1%" id="btf' + c_abas + '"><span class="" style="background-color:black" onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\'),inicia_aba('+c_abas+')" id="titulo' + c_abas + '">' + titulo + '</span><span onclick="f_abas(' + c_abas + ')"  >X</span></button>';
    // }
    // var bgbtn = `background:url('/api/img/placa.png');background-repeat: no-repeat;text-align:left`;
    var bgbtn = ``;
    if(c_abas % 2 > 0){
        // var bgbtn = `background:url('/api/img/placa2.png');background-repeat: no-repeat;text-align:left`;
        var bgbtn = ``;
    }
    // if (f == "2") {
    //     var aba = '<button class="btn col col-{breakpoint}-auto" style="color:black;width:100%;padding-inline:1%;border-color:black;border-width:thin;font-size:larger;font-weight:bold;text-shadow: -1px -1px 0px #e7da11, -1px 1px 0px #e7da11, 1px -1px 0px #e7da11, 1px 0px 0px #e7da11;'+bgbtn+'" id="btf' + c_abas + '" onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\'),inicia_aba('+c_abas+')" id="titulo' + c_abas + '">&nbsp;&nbsp;&nbsp;' + titulo + '</button>';
    // } else {
    //     var aba = '<button class="btn btn-light col col-{breakpoint}-auto" style="margin-bottom:0px !important;width:100%;padding-inline:1%" id="btf' + c_abas + '"><span class="" style="background-color:black" onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\'),inicia_aba('+c_abas+')" id="titulo' + c_abas + '">' + titulo + '</span><span onclick="f_abas(' + c_abas + ')"  >X</span></button>';
    // }
    if (f == "2") {
        var aba = '<button class="btn col col-{breakpoint}-auto" style="color:#ffffff;width:100%;padding-inline:1%;border-color:black;border-width:thin;font-size:large;font-weight:bold;text-shadow: -1px -1px 0px #5009df, -1px 1px 0px #5009df, 1px -1px 0px #5009df, 1px 0px 0px #5009df;'+bgbtn+'" id="btf' + c_abas + '" onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\'),inicia_aba('+c_abas+')" id="titulo' + c_abas + '">&nbsp;&nbsp;&nbsp;' + titulo + '</button>';
    } else {
        var aba = '<button class="btn btn-light col col-{breakpoint}-auto" style="margin-bottom:0px !important;width:100%;padding-inline:1%" id="btf' + c_abas + '"><span class="" style="background-color:black" onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\'),inicia_aba('+c_abas+')" id="titulo' + c_abas + '">' + titulo + '</span><span onclick="f_abas(' + c_abas + ')"  >X</span></button>';
    }

    var tn = '<div id="corpo' + c_abas + '" style="display:none">';
    tn += '' + conteudo + '';
    tn += '</div>';
    var tm_arr = abas_a.length;
    var existe = false;

    // for (var x = 0; x < tm_arr; x++) {
    //     if (abas_a[x] != null) {
    //         var nm_div = "#titulo" + abas_a[x];
    //         if (titulo == $(nm_div).text()) {
    //             existe = true;
    //             seleciona_aba(abas_a[x], $(nm_div).text());
    //         }
    //     }
    // }


    if (existe == false) {
        $('#abas').append(aba);
        $('#principal').append(tn);
        var nm_abass = '#titulo' + c_abas;


        // for (var x = 0; x < tm_arr; x++) {
        //     if (abas_a[x] != null) {
        //         var nm_div = "#corpo" + abas_a[x];
        //         $(nm_div).css("display", "none");
        //     }
        // }

        abas_a[tm_arr] = c_abas;
        c_abas++;
    }
}

function mais_abas_f(conteudo, titulo) {
    f_abas($('#aba_id_resp').val());
    var ende = new Ender;
    var en = ende.ender();
    var tm = new Tm;
    var url_k = ende.loc();
    adicional(titulo);
    var aba = '<span id="btf' + c_abas + '"><button onclick="seleciona_aba(' + c_abas + ', \'' + titulo + '\')" class="btn btn-default" id="titulo' + c_abas + '">' + titulo + '</button><button class="btn btn-danger" onclick="f_abas(' + c_abas + ')"  >X</button></span>';

    var tn = '<div id="corpo' + c_abas + '">';
    tn += '' + conteudo + '';
    tn += '</div>'
    var cook = $.cookie(url_k + "l");
    // var shk = valida_user();
    var tm_arr = abas_a.length;
    var existe = false;

    for (var x = 0; x < tm_arr; x++) {
        if (abas_a[x] != null) {
            var nm_div = "#titulo" + abas_a[x];
            if (titulo == $(nm_div).text()) {
                existe = true;
                seleciona_aba(abas_a[x], $(nm_div).text());
            }
        }
    }


    //if (shk == true) {
    if (existe == false) {
        $('#abas').append(aba);
        $('#principal').append(tn);

        for (var x = 0; x < tm_arr; x++) {
            if (abas_a[x] != null) {
                var nm_div = "#corpo" + abas_a[x];
                $(nm_div).css("display", "none");
            }
        }

        abas_a[tm_arr] = c_abas;

        $('#aba_id_resp').val(c_abas);
        c_abas++;
        //alin2();
        //	sel_edt();
    }
    // }
}

function f_abas(nm) {
    var nm_aba = "#btf" + nm;
    var nm_corp = "#corpo" + nm;
    $(nm_aba).remove();
    $(nm_corp).remove();
    abas_a[nm] = null;
    var tm_arr = abas_a.length;
    for (var x = tm_arr - 1; x >= 0; x--) {
        if (abas_a[x] != null) {
            var nm_div = "#corpo" + abas_a[x];
            $(nm_div).css("display", "flex");
            x = 0;
        }
    }
}


function seleciona_aba(aba_nm, titulo) {
    var tm_arr = abas_a.length;
    adicional(titulo);
    for (var x = 0; x < tm_arr; x++) {
        if (abas_a[x] == aba_nm) {
            var nm_div = "#corpo" + abas_a[x];
            $(nm_div).css("display", "flex");
            var sele_titulo = '#btf' + abas_a[x];
            $(sele_titulo).addClass("btn-default_act");
        } else {
            var nm_div = "#corpo" + abas_a[x];
            $(nm_div).css("display", "none");
            var sele_titulo = '#btf' + abas_a[x];
            $(sele_titulo).removeClass("btn-default_act");
        }
    }
}

function base_abas() {
    c_abas = 0;
    var tn = `
    <div class="container-fluid">
        <div class="row">
            <div class="col-md-12" id="abas" style="margin-top:8px!important;float:left !important;text-align:left !important;">
              
            </div>
        </div>
    </div>
    <div class="container-fluid">
        <div class="row">
            <div class="col-md-12" id="principal">
                
            </div>
        </div>
    </div>`;
    $('#corpo').html(tn);
    $('#abas').css('vertical-align', 'middle');
}

function base_abas_ext() {
    

    var tn = `
    <div class="container-fluid">
        <div class="row" >
            <div class="col-md-12" id="contatos">
                
            </div>
        </div>
    </div>
    <div class="container">
        <div class="row">
            <div class="col-md-4" id="cabecalho">
                
            </div>
            <div class="col-md-8" id="abas" style="margin-top:7px!important;">
              
            </div>
        </div>
    </div>
    <div class="container-fluid">
        <div class="row">
            <div class="col-md-12" id="principal">
                
            </div>
        </div>
    </div>`;

    $('#corpo').html(tn);
    $('#t_central').css("margin-left", "0px");
    $('#cabecalho').css("text-align", "left");
    $('#abas').css('vertical-align', 'middle');
}


function ad_matris_adicional(aba, adicional) {
    var tm_ab = ab.length;
    if (tm_ab != 0) {
        var v = "false";
        for (var x = 0; x < ab.length; x++) {
            if (ab[x] == aba) {
                v = "true";
            }
        }
        if (v == "false") {
            ab[tm_ab] = aba;
            ad[tm_ab] = adicional;
        }
    } else {
        ab[tm_ab] = aba;
        ad[tm_ab] = adicional;
    }

}


function menu_desh_get(id, nome) {
    var ende = new Ender;
    var en = ende.ender();
    var url_k = ende.loc();
    var cook = $.cookie(url_k + "l");
    var funcao_exe = 'menu_desh_get()';
    $.ajax({
        type: "GET",
        url: en,
        dataType: "json",
        data: { 'cook': cook, 'funcao_exe': funcao_exe, 'ps_menu': id },
    })
    .done(function (msg) {
        if (msg == null) {
            return;
        }
        if (msg.respo.length > 0) {
        } else {
            return;
        }
        set_reload_cook(AUTEN.url_k,msg.respo[0].tk_ps_usuario);
 
        var htmlMenu = AUTEN.menu.menuDesh(msg.respo[0].menu);
        mais_abas(htmlMenu, nome);
    })
    .fail(function () {
    })
    .always(function () {
    });
}
