
var tn = ` <div class="row row-sm-2 mx-auto" id="player">
            </div>
            <div class="row row-sm-2 mx-auto" id="playerMin">
            </div>
            <div class="row row-sm-2 mx-auto" id="controle">
            </div>
            <div class="row row-sm-2 mx-auto" id="listaplay" style="display:none;margin-top:10px !important;min-width:270px;overflow-y:scroll;overflow-x:hidden;height:250;">
            </div>`;

$('#baseplayer').html(tn).hide();



function loopLf(f) {
    loopL = f;
    if (f) {
        $('#looph').attr("onclick", "loopLf(false)").attr("class", "btn btn-primary");
    }
    else {
        $('#looph').attr("onclick", "loopLf(true)").attr("class", "btn btn-danger");
    }
}
function player_loop(i) {
    if (i == "1") {
        loopI = true;
        $('#loopl').attr("onclick", "player_loop(0)").attr("class", "btn btn-success");
    }
    else {
        loopI = false;
        $('#loopl').attr("onclick", "player_loop(1)").attr("class", "btn btn-danger");
    }
}

function visibilityHandler(state) {
    if (focused) {
        // //console.log("em foco"); 
        // //console.log(state); 
    }
    else {
        // //console.log("saiu"); 
        // //console.log(state); 
    }
}
(function (cb) {

    if (typeof document.hidden !== "undefined") {
        hidden = "hidden";
        visibilityChange = "visibilitychange";
    } else if (typeof document.mozHidden !== "undefined") {
        hidden = "mozHidden";
        visibilityChange = "mozvisibilitychange";
    } else if (typeof document.msHidden !== "undefined") {
        hidden = "msHidden";
        visibilityChange = "msvisibilitychange";
    } else if (typeof document.webkitHidden !== "undefined") {
        hidden = "webkitHidden";
        visibilityChange = "webkitvisibilitychange";
    }

    if (typeof document.addEventListener === "undefined" || typeof document[hidden] === "undefined") {
        window.onfocus = function () {
            focused = true;
            cb(focused);
        };
        window.onblur = function () {
            focused = false;
            cb(focused);
        };
    } else {
        document.addEventListener(visibilityChange, function () {
            focused = !focused;
            cb(focused);
        }, false);
    }
})(visibilityHandler);

var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);


function resizeYoutube() {

    wdbase = window.innerWidth;
    var colRW = $('.colR').width();
    var colRWP = ((colRW * 5) / 100);
    // //console.log(wdbase);

    marginNameV = "2%";
    marginIMGV = "auto";

    if (isMobileB) {
        marginNameV = "2%";
        marginIMGV = "0%";
        $('.spanNV').css("margin-bottom", marginNameV);
        $('.spanIMGV').css("margin-bottom", marginIMGV);
        // $('.imgDiv').css("margin-bottom", marginIMGV);
    }
    else if (isMobileB10) {
        marginNameV = "-8%";
        marginIMGV = "0%";
        $('.spanNV').css("margin-bottom", marginNameV);
        $('.spanIMGV').css("margin-bottom", marginIMGV);
        // $('.imgDiv').css("margin-bottom", marginIMGV);
        ptopL = "-50";
    }
    else {
        if (wdbase > 991) {
            marginNameV = "-8%";
            marginIMGV = "";
            variaRangeTM = 94;

        }
        else if (wdbase > 575) {
            marginNameV = "-8%";
            marginIMGV = "-5%";
            variaRangeTM = 90;

        }
        else if (wdbase > 204) {
            marginNameV = "-8%";
            marginIMGV = "-8%";
            variaRangeTM = 92;

        }
        else {
            marginNameV = "-8%";
            marginIMGV = "-8%";
            variaRangeTM = 84;

        }
        // $('.imgDiv').css("margin-bottom",marginIMGV);
        // $('.spanNV').css("margin-bottom",marginNameV);
        // $('.spanIMGV').css("margin-bottom",marginIMGV);


    }
    // ajustSizeList();
    // ajusteInst();
}

function resizeAC() {
    var wdbase = window.innerWidth;
    //console.log(wdbase);
    if (isMobileB) {

    }
    else if (isMobileB10) {

    }
    else {
        if (wdbase >= 1200) {
            $('.spanAC').css("left", "95%");
            $('.btnAC').css("left", "95%");
        }
        else if (wdbase >= 992) {
            $('.spanAC').css("left", "93%");
            $('.btnAC').css("left", "93%");
        }
        else if (wdbase >= 768) {
            $('.spanAC').css("left", "90%");
            $('.btnAC').css("left", "90%");
        }
        else if (wdbase >= 480) {
            $('.spanAC').css("left", "85%");
            $('.btnAC').css("left", "85%");
        }
        else {
            $('.spanAC').css("left", "80%");
            $('.btnAC').css("left", "80%");
        }
    }
}

var origTitle, newT, animatedTitle, timer, leng;
origTitle = document.title;

var origTitleP, newTP, animatedTitleP, timerP, lengP;

function animateTitle(newTitle) {
    newTitle = atob(newTitle);
    var currentState = false;
    origTitle = "MANDRAGORA"; // save original title
    // var btns = `<i class="fa fa-play"></i>`;
    var btns = ``;
    // btns = `<button class="btn btn-primary"><i class="fa fa-play"></i></button>`;
    newT = newTitle;
    animatedTitle = newTitle;
    leng = newTitle.length;
    if (timer != undefined) {
        restoreTitle();
    }
    timer = setInterval(startAnimation, 400);

    function startAnimation() {

        document.title = btns + animatedTitle + " " + origTitle;
        $('#playerMin').html(animatedTitle).css("width", $('#controle').css("width"));

        var tia = animatedTitle.split("");

        // if(animatedTitle.length > 0){
        if (animatedTitle.length > 1) {
            tia.shift();
            animatedTitle = tia.join("");
        }
        // }
        else {
            animatedTitle = newT;
        }
        // animate between the original and the new title
        // currentState = !currentState;
    }
}

function restoreTitle() {
    clearInterval(timer);
    document.title = origTitle;
}

function onYouTubeIframeAPIReady(id) {
    if (id != undefined) {
        if ($('#player').html() != undefined) {
            $('#player').remove();
            $('#baseplayer').html("").css("margin-top", "10px").show();
            var tn = `  <div class="row row-sm-2 mx-auto" id="player">
                        </div>
                        <div class="row row-sm-4 panel panel-primary mx-auto" id="playerMin" style="font-size:medium;font-weight:bold">
                        </div>
                        <div class="row row-sm-4 panel panel-primary mx-auto" style="display:none" id="saveFormT">
                        </div>
                        <div class="row row-sm-4 mx-auto" id="controle">
                        </div>
                        <div class="row row-sm-4 mx-auto" id="listaplay" style="display:none;margin-top:10px !important;overflow-y:scroll;overflow-x:hidden;height:250;">
                        </div>
                       `;
            $('#baseplayer').html(tn);
            $('#listaplay').css("overflow-y", "scroll").css("overflow-x", "hidden").css("height", "250");
        }
        opts = {
            height: '220',
            width: '300',
            videoId: id,
            autoplay: 1,
            fs: "0",
            iv_load_policy: "3",
            rel: "0",
            events: {
                'onReady': onPlayerReady,
                'onStateChange': onPlayerStateChange
            }
        };
        player = new YT.Player('player', opts);
        // if(before){
        $(window).on("beforeunload", function (event) {

            window.localStorage.setItem("s", player.getCurrentTime());

            window.localStorage.setItem("tocando", PLAYERATUAL);

            event.preventDefault();

            before = false;
        });

        // }
        resizeYoutube();

        // reload_list_player();
    }
}

function onYouTubeIframeAPIReadyA(id, s) {
    if (s === undefined) {
        s = 0;
    }
    // window.localStorage.setItem("tocando",PLAYERATUAL);
    // window.localStorage.setItem("s",n);
    // //console.log("s= "+s);
    // $('#baseplayer').show();
    if (id != undefined) {
        if ($('#player').html() != undefined) {
            $('#player').remove();
            $('#baseplayer').html("").css("margin-top", "10px").show();
            var tn = `  <div class="row row-sm-2 mx-auto" id="player">
                        </div>
                        <div class="row row-sm-4 panel panel-primary mx-auto" id="playerMin" style="font-size:medium;font-weight:bold">
                        </div>
                        <div class="row row-sm-4 panel panel-primary mx-auto" style="display:none" id="saveFormT">
                        </div>
                        <div class="row row-sm-4 mx-auto" id="controle">
                        </div>
                        <div class="row row-sm-4 mx-auto" id="listaplay" style="display:none;margin-top:10px !important;overflow-y:scroll;overflow-x:hidden;height:250;">
                        </div>
                       `;
            $('#baseplayer').html(tn);
            $('#listaplay').css("overflow-y", "scroll").css("overflow-x", "hidden").css("height", "250");
        }
        opts = {
            height: '220',
            width: '300',
            videoId: id,
            fs: "0",
            iv_load_policy: "3",
            rel: 0,
            autoplay: 1,
            events: {
                'onReady': onPlayerReady,
                'onStateChange': onPlayerStateChange
            }
        };
        player = new YT.Player('player', opts);
        if (before) {
            $(window).on("beforeunload", function (event) {

                window.localStorage.setItem("s", player.getCurrentTime());

                window.localStorage.setItem("tocando", PLAYERATUAL);

                event.preventDefault();

            });
            before = false;
        }
        resizeYoutube();
    }
}
$(window).on("resize", function (event) {
    // resizeAC();
    resizeYoutube();
    event.preventDefault();

});


function onPlayerReady(event) {
    event.target.playVideo();
}

function RemoveVideoLista(url, x1, aba) {

    var iu = confirm("Deseja Realmente Remover Todas da Lista?");
    if (iu) {
        if (LISTAYOUTUBE.length == 1) {
            LISTAYOUTUBE = [];
            LISTAYOUTUBECATEGORIA = [];
            $('#listaplay').html("").hide();
            $('#playerMin').html("").hide();
            $('#controle').html("").hide();
            window.localStorage.setItem("listamandragora", null);
            window.localStorage.setItem("listamandragoraC", null);
            player.destroy();
            restoreTitle();
            $('.checkV').css("color", 'lightgrey');
            return;
        }
        else {
            for (var x = 0; x < listaP.length; x++) {
                // for (var y = 0; y < LISTAIMGG.length; y++) {
                if (listaP[x].aba == aba) {
                    if (listaP[x].url == url) {
                        // if(LISTAIMGG[y].x1 == x1){
                        LISTAYOUTUBE[x] = null;
                        LISTAYOUTUBECATEGORIA[x] = null;
                        var painelImg = x1;
                        $('#removerAll_' + painelImg).hide();
                        $('#icoCheckv_' + painelImg).css("color", "lightgrey");
                        // }
                    }
                }
                // }
            }
        }

        var listaid = LISTAYOUTUBE;
        var aux;
        var listaidC = LISTAYOUTUBECATEGORIA;
        var auxC;
        for (var x = 0; x < listaid.length; x++) {
            for (var y = 0; y < listaid.length; y++) {
                if (listaid[x] == null) {
                    if (listaid.length > 1) {
                        if (listaid[y] != null) {
                            aux = listaid[x];
                            listaid[x] = listaid[y];
                            listaid[y] = aux;

                            auxC = listaidC[x];
                            listaidC[x] = listaidC[y];
                            listaidC[y] = auxC;
                        }
                    }
                }
            }
        }

        // listaid = listaid.reverse();
        // listaidC = listaidC.reverse();
        var nulls_count = 0;
        for (var z = 0; z < listaid.length; z++) {
            if (listaid[z] == null) {
                nulls_count++;
            }
        }
        for (var x2 = 0; x2 < nulls_count; x2++) {
            listaid.shift();
            listaidC.shift();
        }

        setTimeout(function () {
            LISTAYOUTUBE = listaid;
            LISTAYOUTUBECATEGORIA = listaidC;
            var obj = JSON.stringify(LISTAYOUTUBE);
            var lis = btoa(obj);
            window.localStorage.setItem("listamandragora", lis);
            var objC = JSON.stringify(LISTAYOUTUBECATEGORIA);
            var lisC = btoa(objC);
            window.localStorage.setItem("listamandragoraC", lisC);
            reload_list_player();
        }, 2000)

    }
}
function RemoveVideoLista_all() {
    var iu = confirm("Deseja Realmente Limpar a Lista?");
    if (iu) {
        LISTAYOUTUBE = [];
        LISTAYOUTUBECATEGORIA = [];
        player.destroy();
        $('#listaplay').html("").hide();
        $('#playerMin').html("").hide();
        $('#controle').html("").hide();
        restoreTitle();
        window.localStorage.setItem("listamandragora", null);
        window.localStorage.setItem("listamandragoraC", null);
    }
}

function upPlayList(x) {
    var aux = [];
    if (x > 0) {
        var y = x - 1;
        aux = LISTAYOUTUBE[x];
        LISTAYOUTUBE[x] = LISTAYOUTUBE[y];
        LISTAYOUTUBE[y] = aux;
        reload_list_player();
    }
}

function downPlayList(x) {
    var aux = [];
    if (x < (LISTAYOUTUBE.length) - 2) {
        var y = x + 1;
        aux = LISTAYOUTUBE[x];
        LISTAYOUTUBE[x] = LISTAYOUTUBE[y];
        LISTAYOUTUBE[y] = aux;
        reload_list_player();
    }
}

function minMax(ident) {
    if (ident == 1) {
        $('#minMax').attr("onclick", "minMax(2)").attr("title", "Maximizar");
        $('#minMax').attr("class", "btn btn-primary");
        $('#minMaxI').attr("class", "fa fa-expand");
        $("#player").hide();
        $('#playerMin').css("width", $('#controle').css("width"));

        expandPlayer = false;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    else if (ident == 2) {
        $('#minMax').attr("onclick", "minMax(1)").attr("title", "Minimizar");
        $('#minMax').attr("class", "btn btn-warning");
        $('#minMaxI').attr("class", "fa fa-compress");
        $("#player").show();
        $('#controle').css("width", $('#player').css("width"));
        $('#playerMin').css("width", $('#player').css("width"));
        expandPlayer = true;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
}

function seg_fm_time(given_seconds) {
    // given_seconds = 5481.662028051498;
    dateObj = new Date(given_seconds * 1000);
    hours = dateObj.getUTCHours();
    minutes = dateObj.getUTCMinutes();
    seconds = dateObj.getSeconds();

    timeString = hours.toString().padStart(2, '0')
        + ':' + minutes.toString().padStart(2, '0')
        + ':' + seconds.toString().padStart(2, '0');
    return timeString;
}

var inter_save_t = 0;

function getRealTime() {
    var s = player.getCurrentTime();
    $('#tempoF').val(s);
    $('#mtime').html(seg_fm_time(s));
}

function pauseInter() {
    clearInterval(inter_save_t);
}
function playInter() {
    inter_save_t = setInterval(getRealTime, 400);
}
function salvar_trecho() {
    var s = player.getCurrentTime();
    var d = player.getDuration();
    var tn = `
                    <div class="col col-sm-12">
                        <div class="row row-sm-12">
                            <div class="col col-sm-8">
                                <input type="text" class="btn" placeholder="Nome" id="nomeF"/>
                            </div>
                            <div class="col col-sm-4">
                                <span id="mtime"></span>
                            </div>
                        </div>
                        <div class="row row-sm-12">
                            <div class="col col-sm-12">
                                <input id="tempoF" oninput="player.seekTo($(this).val(),true),$('#mtime').html(seg_fm_time($(this).val())),pauseInter()" onchange="player.seekTo($(this).val(),true),$('#mtime').html(seg_fm_time($(this).val())),playInter()" class="range" type="range" value="0" max="${d}"/>
                            </div>
                        </div>
                        <div class="row row-sm-12">
                            <div class="col col-sm-12">
                                <button class="btn btn-success" onclick="salvar_trecho_F()">Salvar</button>
                                <button class="btn btn-danger" onclick="fechar_trechoF()">Voltar</button>
                            </div>
                        </div>
                    </div>
        `;
    $('#saveFormT').show().html(tn);
    $('#tempoF').val(s);
    $('#mtime').html(seg_fm_time(s));



}

function fechar_trechoF() {
    clearInterval(inter_save_t);
    $('#saveFormT').hide().html("");
}

function getReloadLocalF() {

    var itemF = window.localStorage.getItem("LISTAFAVT");
    if ((itemF != null) && (itemF != "")) {
        var itemFS = JSON.parse(atob(itemF));
        if (itemFS.length > 0) {
            LISTAFAVT = itemFS;
            reloadLF();
        }
    }
}

function removeL(urlL, x, ids, idLix) {
    var s = $('#' + ids).val();
    var nome = $('#' + ids + " option:selected").text();
    for (var y = 0; y < LISTAFAVT.length; y++) {
        var itemF = JSON.parse(atob(LISTAFAVT[y]));
        var tnx = `${itemF.nome} - ${itemF.time}`;
        if ((s == itemF.s) && (nome == tnx)) {
            // //console.log(y);
            LISTAFAVT[y] = null;
            var objL = btoa(JSON.stringify(LISTAFAVT));
            window.localStorage.setItem("LISTAFAVT", objL);
        }
    }


    reloadLF();
}

function RemoveFavListaF(urlL, x, ids, idLix) {
    var cl = $('#' + ids).attr("class");
    if (cl.indexOf('btn-success') != -1) {
        $('#' + ids).attr("onchange", `removeL('${urlL}',${x},'${ids}','${idLix}')`).removeClass("btn-success").addClass("btn-danger");
        $('#' + idLix).removeClass("btn-danger").addClass("btn-success");
    }
    else {
        $('#' + ids).attr("onchange", `PlayVideoListaF('${urlL}',${x},'${ids}','${idLix}')`).removeClass("btn-danger").addClass("btn-success");
        $('#' + idLix).removeClass("btn-success").addClass("btn-danger");

    }
}

function reloadLF() {
    //reload
    for (var x = 0; x < listaP.length; x++) {
        var sel = `<div class="col col-sm-12"><i class="fa fa-star btn btn-secondary" style="color:gold"></i>&nbsp;&nbsp;<select id="favL_${x}" data_url="${listaP[x].url}" class="btn btn-success" onchange="PlayVideoListaF('${listaP[x].url}',${x},'favL_${x}')">`;
        sel += `<option value="">Selecione</option>`;
        var tnx = "";
        for (var y = 0; y < LISTAFAVT.length; y++) {
            if (LISTAFAVT[y] != null) {
                var itemF = JSON.parse(atob(LISTAFAVT[y]));
                if (listaP[x].url == itemF.url) {
                    tnx += `<option value="${itemF.s}">`;
                    tnx += `${itemF.nome} - ${itemF.time}`;
                    tnx += `</option>`;
                }
            }
        }
        sel += tnx;
        sel += `</select>&nbsp;&nbsp;<i onclick="RemoveFavListaF('${listaP[x].url}',${x},'favL_${x}','apg_${x}')" id="apg_${x}" class="fa fa-trash-o btn btn-danger"></i></div><br>`;
        if (tnx != "") {
            $("#fav_" + x).html(sel);
        }
    }
}

function salvar_trecho_F() {
    var s = $('#tempoF').val();
    var atual = $("#atual_" + PLAYERATUAL);
    var url = atual.attr("dataurl");
    var titulo = atual.attr("title");
    var nome = $("#nomeF").val();
    var atime = seg_fm_time(s);

    var latula = { 'nome': nome, 'titulo': titulo, 'url': url, 's': s, 'time': atime };

    var obj = JSON.stringify(latula);
    LISTAFAVT.push(btoa(obj));
    var objL = btoa(JSON.stringify(LISTAFAVT));
    window.localStorage.setItem("LISTAFAVT", objL);

    reloadLF();

    clearInterval(inter_save_t);

    setTimeout(function () {
        $('#saveFormT').hide().html("");
    }, 1000)
    /* a volta
    var listg = JSON.parse(atob(objL));
   
    for(var x=0;x < listg.length; x++){
       JSON.parse(atob(listg[x]));
    }
    */



}

function ajustSizeList() {
    var bwl = $('#listaplay').width();
    $('.bli').css("width", (bwl - ((bwl * 20) / 100)));

}

function shLista(i) {
    if (i == "1") {
        shlista = true;
        window.localStorage.setItem("shlista", shlista);
        $('#listaplay').hide();
        $('#listaSH').attr("onclick", "shLista(2)").attr("class", "btn btn-success");
    }
    else {
        shlista = false;
        window.localStorage.setItem("shlista", shlista);
        $('#listaplay').show();
        $('#listaSH').attr("onclick", "shLista(1)").attr("class", "btn btn-danger");
    }
}

function mute(v) {
    if (v == 1) {
        $('#mudoI').removeClass("fa-volume-mute").addClass("fa-volume-high");
        $('#mudo').attr("onclick", "mute(2)");
        $('#mudoIA').removeClass("fa-volume-mute").addClass("fa-volume-high");
        $('#mudoA').attr("onclick", "mute(2)");
        player.mute();
    }
    else {
        $('#mudoI').removeClass("fa-volume-high").addClass("fa-volume-mute");
        $('#mudo').attr("onclick", "mute(1)");
        $('#mudoIA').removeClass("fa-volume-high").addClass("fa-volume-mute");
        $('#mudoA').attr("onclick", "mute(1)");
        player.unMute();
    }
}

function reload_list_player() {
    var tn = ``;
    var tn2 = ``;
    var man = true;
    var pr = false;
    var listass = {};
    listaP = [];
    var listaI = [];
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        for (var y = 0; y < LISTAIMGG.length; y++) {
            if (LISTAIMGG[y].aba == LISTAYOUTUBECATEGORIA[x]) {
                if (LISTAIMGG[y].video == LISTAYOUTUBE[x]) {
                    listass = { 'url': LISTAYOUTUBE[x], 'title': LISTAIMGG[y].title, 'img': LISTAIMGG[y].img, 'x1': LISTAIMGG[y].x1, 'x': x, 'imgV': LISTAIMGG[y].imgV, 'xP': LISTAIMGG[y].x, 'aba': LISTAIMGG[y].aba, 'midia': LISTAIMGG[y].midia, 'pagina': LISTAIMGG[y].pagina, 'abaN': LISTAIMGG[y].abaN };
                    listaP[x] = listass;
                    $('#icoCheckv_' + LISTAIMGG[y].x1 + "").css("color", "rgb(103, 255, 0)");
                    man = true;
                }
            }
        }

    }

    for (var q = 0; q < listaP.length; q++) {
        if (listaP[q] === undefined) {
            if (LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q]) != -1) {
                listass = { 'url': LISTAYOUTUBE[q], 'title': LISTAYOUTUBETITULOB[LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q])] };
                listaP[q] = listass;
            }
            else {
                removePlayListNEA(LISTAYOUTUBE[q]);
                break;
            }
        }
    }

    var n = parseInt(window.localStorage.getItem("tocando"));
    var s = parseInt(window.localStorage.getItem("s"));
    if (n != null) {
    }
    else {
        n = 0;
        window.localStorage.setItem("tocando", 0);
    }
    if (s != null) {
    }
    else {
        s = 0;
        window.localStorage.setItem("s", 0);
    }

    // PlayVideoListaA(LISTAYOUTUBE[n],n, s);

    // tn += `<div class="row row-sm-12">`;
    var num = 0;
    tn2 += `<div class="col col-sm-12">`;
    // //console.log(listaP);
    for (var z = 0; z < listaP.length; z++) {
        if (z == PLAYERATUAL) {
            animateTitle(listaP[z].title);
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12">`;
            tn2 += `<button class="btn btn-success bli" id="atual_${PLAYERATUAL}" title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;margin-left:2px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${PLAYERATUAL}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${PLAYERATUAL}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${PLAYERATUAL}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:yellow !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${PLAYERATUAL}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;


            if (z > 0) {
                var p = z - 1;
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row" id="rowCol1">`;
                tn += `<button class="btn btn-primary" title="Anterior" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="a" onclick="AnteriorVideoLista('${listaP[p].url}', ${p})"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            else {
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row" id="rowCol1">`;
                tn += `<button class="btn btn-defaut" title="Anterior" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            if (z < (listaP.length - 1)) {
                var a = z + 1;
                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-primary" title="Proximo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="n" onclick="ProximoVideoLista('${listaP[a].url}', ${a})"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;
                // tn += `</div>`;

            }
            else {
                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-default" title="Proximo" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black" accesskey="n" ><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:medium;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;
                // tn += `</div>`;

            }
        }
        else {
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12" style="">`;
            tn2 += `<button class="btn btn-primary bli" id="atual_${z}"  title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${z}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${z}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${z}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:green !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${z}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;

        }
    }

    tn2 += `</div>`;
    // tn += `</div>`;
    $('#controle').html(tn);
    // setTimeout(function () {
    $("#playerMin").show();
    if (loopI) {
        $('#loopl').attr("onclick", "player_loop(0)").attr("class", "btn btn-success");
    }
    else {
        $('#loopl').attr("onclick", "player_loop(1)").attr("class", "btn btn-danger");
    }
    if (loopL) {
        $('#looph').attr("onclick", "loopLf(false)").attr("class", "btn btn-primary");
    }
    else {
        $('#looph').attr("onclick", "loopLf(true)").attr("class", "btn btn-danger");
    }
    var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
    if (shlista_ != null) {
        shlista = shlista_;
        window.localStorage.setItem("shlista", shlista);
    }
    else {
        window.localStorage.setItem("shlista", shlista);
    }
    if (shlista) {
        $('#listaplay').hide();
        $('#listaSH').attr("onclick", "shLista(2)").attr("class", "btn btn-success");
    }
    else {
        $('#listaplay').show();
        $('#listaSH').attr("onclick", "shLista(1)").attr("class", "btn btn-danger");
    }
    // $('#listaplay').html(tn2).prop("scrollTop", div.prop("scrollHeight"));
    $('#listaplay').html(tn2).prop("scrollTop", $('#listaplay').prop("scrollHeight"));

    getReloadLocalF();
    ajustSizeList();
    reloadLF();


    playlist = listaP;
    var mplayer = parseBoolean(window.localStorage.getItem("mplayer"));
    if (mplayer != null) {
        expandPlayer = mplayer;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    else {
        expandPlayer = true;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    if (expandPlayer) {
        minMax(2);
    }
    else {
        minMax(1);
    }
    var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
    if (shlista_ != null) {
        shlista = shlista_;
        window.localStorage.setItem("shlista", shlista_);
    }
    else {
        window.localStorage.setItem("shlista", shlista);
    }
    // getReloadLocalF();
    // ajustSizeList();

}

function reload_list_player2() {
    var tn = ``;
    var tn2 = ``;
    var man = true;
    var pr = false;
    var listass = {};
    listaP = [];
    var listaI = [];
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        for (var y = 0; y < LISTAIMGG.length; y++) {
            if (LISTAIMGG[y].aba == LISTAYOUTUBECATEGORIA[x]) {
                if (LISTAIMGG[y].video == LISTAYOUTUBE[x]) {
                    listass = { 'url': LISTAYOUTUBE[x], 'title': LISTAIMGG[y].title, 'img': LISTAIMGG[y].img, 'x1': LISTAIMGG[y].x1, 'x': x, 'imgV': LISTAIMGG[y].imgV, 'xP': LISTAIMGG[y].x, 'aba': LISTAIMGG[y].aba, 'midia': LISTAIMGG[y].midia, 'pagina': LISTAIMGG[y].pagina, 'abaN': LISTAIMGG[y].abaN };
                    listaP[x] = listass;
                    man = true;
                }
            }

        }

    }

    for (var q = 0; q < listaP.length; q++) {
        if (listaP[q] === undefined) {
            if (LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q]) != -1) {
                listass = { 'url': LISTAYOUTUBE[q], 'title': LISTAYOUTUBETITULOB[LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q])] };
                listaP[q] = listass;
            }
            else {
                removePlayListNEA(LISTAYOUTUBE[q]);
                // reload_list_player();
                break;
            }
        }
    }

    var n = parseInt(window.localStorage.getItem("tocando"));
    var s = parseInt(window.localStorage.getItem("s"));
    if (n != null) {
    }
    else {
        n = 0;
        window.localStorage.setItem("tocando", 0);
    }
    if (s != null) {
    }
    else {
        s = 0;
        window.localStorage.setItem("s", 0);
    }

    PlayVideoListaA(LISTAYOUTUBE[n], n, s);

    // tn += `<div class="row row-sm-12">`;
    var num = 0;
    tn2 += `<div class="col col-sm-12">`;
    // //console.log(listaP);
    for (var z = 0; z < listaP.length; z++) {
        if (z == PLAYERATUAL) {
            animateTitle(listaP[z].title);
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12">`;
            tn2 += `<button class="btn btn-success bli" id="atual_${PLAYERATUAL}" title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;margin-left:2px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${PLAYERATUAL}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${PLAYERATUAL}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${PLAYERATUAL}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:yellow !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${PLAYERATUAL}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;


            if (z > 0) {
                var p = z - 1;
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row" id="rowCol1">`;
                tn += `<button class="btn btn-primary" title="Anterior" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="a" onclick="AnteriorVideoLista('${listaP[p].url}', ${p})"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            else {
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row" id="rowCol1">`;
                tn += `<button class="btn btn-defaut" title="Anterior" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            if (z < (listaP.length - 1)) {
                var a = z + 1;
                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-primary" title="Proximo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="n" onclick="ProximoVideoLista('${listaP[a].url}', ${a})"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;
                // tn += `</div>`;

            }
            else {
                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-default" title="Proximo" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black" accesskey="n" ><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:medium;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;
                // tn += `</div>`;

            }
        }
        else {
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12" style="">`;
            tn2 += `<button class="btn btn-primary bli" id="atual_${z}"  title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${z}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${z}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${z}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:green !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${z}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;

        }
    }

    tn2 += `</div>`;
    // tn += `</div>`;
    $('#controle').html(tn);
    setTimeout(function () {
        $("#playerMin").show();
        if (loopI) {
            $('#loopl').attr("onclick", "player_loop(0)").attr("class", "btn btn-success");
        }
        else {
            $('#loopl').attr("onclick", "player_loop(1)").attr("class", "btn btn-danger");
        }
        if (loopL) {
            $('#looph').attr("onclick", "loopLf(false)").attr("class", "btn btn-primary");
        }
        else {
            $('#looph').attr("onclick", "loopLf(true)").attr("class", "btn btn-danger");
        }
        var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
        if (shlista_ != null) {
            shlista = shlista_;
            window.localStorage.setItem("shlista", shlista);
        }
        else {
            window.localStorage.setItem("shlista", shlista);
        }
        if (shlista) {
            $('#listaplay').hide();
            $('#listaSH').attr("onclick", "shLista(2)").attr("class", "btn btn-success");
        }
        else {
            $('#listaplay').show();
            $('#listaSH').attr("onclick", "shLista(1)").attr("class", "btn btn-danger");
        }
        // $('#listaplay').html(tn2).prop("scrollTop", div.prop("scrollHeight"));
        $('#listaplay').html(tn2).prop("scrollTop", $('#listaplay').prop("scrollHeight"));
        // $("#atual_" + PLAYERATUAL).focus();
        getReloadLocalF();
        ajustSizeList();
        reloadLF();
    }, 1000)
    playlist = listaP;
    var mplayer = parseBoolean(window.localStorage.getItem("mplayer"));
    if (mplayer != null) {
        expandPlayer = mplayer;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    else {
        expandPlayer = true;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    if (expandPlayer) {
        minMax(2);
    }
    else {
        minMax(1);
    }
    var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
    if (shlista_ != null) {
        shlista = shlista_;
        window.localStorage.setItem("shlista", shlista_);
    }
    else {
        window.localStorage.setItem("shlista", shlista);
    }
    // getReloadLocalF();
    // ajustSizeList();

}

function reload_list_player3() {
    var tn = ``;
    var tn2 = ``;
    var man = true;
    var pr = false;
    var listass = {};
    listaP = [];
    var listaI = [];
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        for (var y = 0; y < LISTAIMGG.length; y++) {
            if (LISTAIMGG[y].aba == LISTAYOUTUBECATEGORIA[x]) {
                if (LISTAIMGG[y].video == LISTAYOUTUBE[x]) {
                    listass = { 'url': LISTAYOUTUBE[x], 'title': LISTAIMGG[y].title, 'img': LISTAIMGG[y].img, 'x1': LISTAIMGG[y].x1, 'x': x, 'imgV': LISTAIMGG[y].imgV, 'xP': LISTAIMGG[y].x, 'aba': LISTAIMGG[y].aba, 'midia': LISTAIMGG[y].midia, 'pagina': LISTAIMGG[y].pagina, 'abaN': LISTAIMGG[y].abaN };
                    listaP[x] = listass;
                    man = true;
                }
            }

        }
    }
    for (var q = 0; q < listaP.length; q++) {
        if (listaP[q] === undefined) {
            if (LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q]) != -1) {
                listass = { 'url': LISTAYOUTUBE[q], 'title': LISTAYOUTUBETITULOB[LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q])] };
                listaP[q] = listass;
            }
            else {
                removePlayListNE(LISTAYOUTUBE[q]);
                // reload_list_player();
                break;
            }
        }
    }
    // tn += `<div class="row row-sm-12">`;
    var num = 0;
    tn2 += `<div class="col col-sm-12">`;
    // //console.log(listaP);
    for (var z = 0; z < listaP.length; z++) {
        if (z == PLAYERATUAL) {
            animateTitle(listaP[z].title);
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);

            tn2 += `<div class="row row-sm-12">`;
            tn2 += `<button class="btn btn-success bli" id="atual_${PLAYERATUAL}" title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;margin-left:2px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${PLAYERATUAL}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${PLAYERATUAL}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${PLAYERATUAL}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:yellow !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${PLAYERATUAL}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;


            if (z > 0) {
                var p = z - 1;
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row row-sm-12" id="rowCol1">`;
                tn += `<button class="btn btn-primary" title="Anterior" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="a" onclick="AnteriorVideoLista('${listaP[p].url}', ${p})"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            else {
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row row-sm-12" id="rowCol1">`;
                tn += `<button class="btn btn-defaut" title="Anterior" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            if (z < (listaP.length - 1)) {
                var a = z + 1;

                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-primary" title="Proximo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="n" onclick="ProximoVideoLista('${listaP[a].url}', ${a})"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;

                // tn += `</div>`;

            }
            else {

                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-default" title="Proximo" style="width:40;height:40;font-size:large;background-color:white !important" accesskey="n"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;

                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;

                // tn += `</div>`;
            }
        }
        else {
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12" style="">`;
            tn2 += `<button class="btn btn-primary bli" id="atual_${z}"  title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${z}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${z}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${z}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:green !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${z}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;
        }
    }

    tn2 += `</div>`;
    // tn += `</div>`;
    $('#controle').html(tn);
    setTimeout(function () {
        $("#playerMin").show();
        if (loopI) {
            $('#loopl').attr("onclick", "player_loop(0)").attr("class", "btn btn-success");
        }
        else {
            $('#loopl').attr("onclick", "player_loop(1)").attr("class", "btn btn-danger");
        }
        if (loopL) {
            $('#looph').attr("onclick", "loopLf(false)").attr("class", "btn btn-primary");
        }
        else {
            $('#looph').attr("onclick", "loopLf(true)").attr("class", "btn btn-danger");
        }
        var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
        if (shlista_ != null) {
            shlista = shlista_;
            window.localStorage.setItem("shlista", shlista);
        }
        else {
            window.localStorage.setItem("shlista", shlista);
        }
        if (shlista) {
            $('#listaplay').hide();
            $('#listaSH').attr("onclick", "shLista(2)").attr("class", "btn btn-success");
        }
        else {
            $('#listaplay').show();
            $('#listaSH').attr("onclick", "shLista(1)").attr("class", "btn btn-danger");
        }
        // $('#listaplay').html(tn2).prop("scrollTop", div.prop("scrollHeight"));
        $('#listaplay').html(tn2).prop("scrollTop", $('#listaplay').prop("scrollHeight"));
        getReloadLocalF();
        ajustSizeList();
        reloadLF();
    }, 1000)
    playlist = listaP;
    var mplayer = parseBoolean(window.localStorage.getItem("mplayer"));
    if (mplayer != null) {
        expandPlayer = mplayer;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    else {
        expandPlayer = true;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    if (expandPlayer) {
        minMax(2);
    }
    else {
        minMax(1);
    }
    var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
    if (shlista_ != null) {
        shlista = shlista_;
        window.localStorage.setItem("shlista", shlista_);
    }
    else {
        window.localStorage.setItem("shlista", shlista);
    }
    // getReloadLocalF();
    // ajustSizeList();
}

function reload_list_player4() {
    var tn = ``;
    var tn2 = ``;
    var man = true;
    var pr = false;
    var listass = {};
    listaP = [];
    var listaI = [];
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        for (var y = 0; y < LISTAIMGG.length; y++) {
            if (LISTAIMGG[y].aba == LISTAYOUTUBECATEGORIA[x]) {
                if (LISTAIMGG[y].video == LISTAYOUTUBE[x]) {
                    listass = { 'url': LISTAYOUTUBE[x], 'title': LISTAIMGG[y].title, 'img': LISTAIMGG[y].img, 'x1': LISTAIMGG[y].x1, 'x': x, 'imgV': LISTAIMGG[y].imgV, 'xP': LISTAIMGG[y].x, 'aba': LISTAIMGG[y].aba, 'midia': LISTAIMGG[y].midia, 'pagina': LISTAIMGG[y].pagina, 'abaN': LISTAIMGG[y].abaN };
                    listaP[x] = listass;
                    man = true;
                }
            }

        }
    }

    var num = 0;
    tn2 += `<div class="col col-sm-12">`;
    // //console.log(listaP);
    for (var z = 0; z < listaP.length; z++) {
        if (z == PLAYERATUAL) {
            animateTitle(listaP[z].title);
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);

            tn2 += `<div class="row row-sm-12">`;
            tn2 += `<button class="btn btn-success bli" id="atual_${PLAYERATUAL}" title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;margin-left:2px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${PLAYERATUAL}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${PLAYERATUAL}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${PLAYERATUAL}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:yellow !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${PLAYERATUAL}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;


            if (z > 0) {
                var p = z - 1;
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row row-sm-12" id="rowCol1">`;
                tn += `<button class="btn btn-primary" title="Anterior" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="a" onclick="AnteriorVideoLista('${listaP[p].url}', ${p})"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            else {
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row row-sm-12" id="rowCol1">`;
                tn += `<button class="btn btn-defaut" title="Anterior" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            if (z < (listaP.length - 1)) {
                var a = z + 1;

                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-primary" title="Proximo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="n" onclick="ProximoVideoLista('${listaP[a].url}', ${a})"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;

                // tn += `</div>`;

            }
            else {

                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-default" title="Proximo" style="width:40;height:40;font-size:large;background-color:white !important" accesskey="n"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;

                // tn += `</div>`;
            }
        }
        else {
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));

            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12" style="">`;
            tn2 += `<button class="btn btn-primary bli" id="atual_${z}"  title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${z}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${z}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${z}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:green !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${z}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;
        }
    }

    tn2 += `</div>`;
    // tn += `</div>`;
    $('#controle').html(tn);
    $('#listaplay').html(tn2).prop("scrollTop", $('#listaplay').prop("scrollHeight"));

    setTimeout(function () {
        if (loopI) {
            $('#loopl').attr("onclick", "player_loop(0)").attr("class", "btn btn-success");
        }
        else {
            $('#loopl').attr("onclick", "player_loop(1)").attr("class", "btn btn-danger");
        }
        if (loopL) {
            $('#looph').attr("onclick", "loopLf(false)").attr("class", "btn btn-primary");
        }
        else {
            $('#looph').attr("onclick", "loopLf(true)").attr("class", "btn btn-danger");
        }

        // $("#atual_"+PLAYERATUAL).attr("class","btn btn-primary bli");
        playlist = listaP;
        var mplayer = parseBoolean(window.localStorage.getItem("mplayer"));
        if (mplayer != null) {
            expandPlayer = mplayer;
            window.localStorage.setItem("mplayer", expandPlayer);
        }
        else {
            expandPlayer = true;
            window.localStorage.setItem("mplayer", expandPlayer);
        }
        if (expandPlayer) {
            minMax(2);
        }
        else {
            minMax(1);
        }
        var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
        if (shlista_ != null) {
            shlista = shlista_;
            window.localStorage.setItem("shlista", shlista_);
        }
        else {
            window.localStorage.setItem("shlista", shlista);
        }
        if (shlista) {
            $('#listaplay').hide();
            $('#listaSH').attr("onclick", "shLista(2)").attr("class", "btn btn-success");
        }
        else {
            $('#listaplay').show();
            $('#listaSH').attr("onclick", "shLista(1)").attr("class", "btn btn-danger");
        }
        getReloadLocalF();
        ajustSizeList();
        reloadLF();
    }, 1000);
    // getReloadLocalF();
    // ajustSizeList();
}

function reload_list_player5(volta) {
    var tn = ``;
    var tn2 = ``;
    var man = true;
    var pr = false;
    var listass = {};
    listaP = [];
    var listaI = [];
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        for (var y = 0; y < LISTAIMGG.length; y++) {
            if (LISTAIMGG[y].aba == LISTAYOUTUBECATEGORIA[x]) {
                if (LISTAIMGG[y].video == LISTAYOUTUBE[x]) {
                    listass = { 'url': LISTAYOUTUBE[x], 'title': LISTAIMGG[y].title, 'img': LISTAIMGG[y].img, 'x1': LISTAIMGG[y].x1, 'x': x, 'imgV': LISTAIMGG[y].imgV, 'xP': LISTAIMGG[y].x, 'aba': LISTAIMGG[y].aba, 'midia': LISTAIMGG[y].midia, 'pagina': LISTAIMGG[y].pagina, 'abaN': LISTAIMGG[y].abaN };
                    listaP[x] = listass;
                    man = true;
                }
            }
        }

    }

    for (var q = 0; q < listaP.length; q++) {
        if (listaP[q] === undefined) {
            if (LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q]) != -1) {
                listass = { 'url': LISTAYOUTUBE[q], 'title': LISTAYOUTUBETITULOB[LISTAYOUTUBEB.indexOf(LISTAYOUTUBE[q])] };
                listaP[q] = listass;
            }
            else {
                removePlayListNEA(LISTAYOUTUBE[q]);
                break;
            }
        }
    }

    var n = parseInt(window.localStorage.getItem("tocando"));
    var s = parseInt(window.localStorage.getItem("s"));
    if (n != null) {
    }
    else {
        n = 0;
        window.localStorage.setItem("tocando", 0);
    }
    if (s != null) {
    }
    else {
        s = 0;
        window.localStorage.setItem("s", 0);
    }

    // PlayVideoListaA(LISTAYOUTUBE[n],n, s);

    // tn += `<div class="row row-sm-12">`;
    var num = 0;
    tn2 += `<div class="col col-sm-12">`;
    // //console.log(listaP);
    for (var z = 0; z < listaP.length; z++) {
        if (z == PLAYERATUAL) {
            animateTitle(listaP[z].title);
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12">`;
            tn2 += `<button class="btn btn-success bli" id="atual_${PLAYERATUAL}" title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;margin-left:2px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${PLAYERATUAL}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${PLAYERATUAL}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${PLAYERATUAL}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:yellow !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${PLAYERATUAL}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;


            if (z > 0) {
                var p = z - 1;
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row" id="rowCol1">`;
                tn += `<button class="btn btn-primary" title="Anterior" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="a" onclick="AnteriorVideoLista('${listaP[p].url}', ${p})"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            else {
                // tn += `<div class="col col-sm-12" id="rowCol0">`;
                // tn += `<div class="row" id="rowCol1">`;
                tn += `<button class="btn btn-defaut" title="Anterior" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black"><i class="fa fa-fast-backward" style="color:red !important"></i></button>`;
            }
            if (z < (listaP.length - 1)) {
                var a = z + 1;
                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-primary" title="Proximo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="n" onclick="ProximoVideoLista('${listaP[a].url}', ${a})"><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;
                // tn += `</div>`;

            }
            else {
                tn += `<button class="btn btn-success" title="Pause" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" id="pp"  accesskey="p" onclick="pp(1)"><i class="fa fa-pause"></i></button>`;
                tn += `<button class="btn btn-primary" title="Stop" style="width:40;height:40;font-size:large;color:black !important;border-width:revert;border-color:black" accesskey="s"  onclick="player.stopVideo(),pp(2)"><i class="fa fa-stop"></i></button>`;
                tn += `<button class="btn btn-default" title="Proximo" style="width:40;height:40;font-size:large;background-color:white !important;border-width:revert;border-color:black" accesskey="n" ><i class="fa fa-fast-forward" style="color:red"></i></button>`;
                tn += `<button class="btn btn-success" title="Favoritar Trecho" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" onclick="salvar_trecho()"><i class="fa fa-plus"></i></button>`;
                tn += `<button class="btn btn-warning" title="Minmizar" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="m"  id="minMax" onclick="minMax(1)"><i id="minMaxI" class="fa fa-compress"></i></button>`;
                tn += `<button class="btn btn-danger" title="Esconder Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="listaSH" onclick="shLista(2)"><i id="listaSHI" class="fa fa-indent"></i></button>`;
                tn += `<button class="btn btn-warning" title="mudo" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="v" id="mudo" onclick="mute(1)"><i id="mudoI" class="fa fa-volume-mute"></i></button>`;

                tn += `<button class="btn btn-danger"  title="Repetir Atual" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="l" id="loopl" onclick="player_loop(1)"><i class="fa fa-repeat"></i></button>`;
                tn += `<button class="btn btn-success" title="Parar Repetir Lista" style="width:40;height:40;font-size:large;border-width:revert;border-color:black" accesskey="h" id="looph" onclick="loopLf(false)"><i class="fa fa-retweet"></i></button>`;
                tn += `<button class="btn btn-danger"  title="Remover Lista" style="width:40;height:40;font-size:large;border-width:medium;border-color:black" onclick="RemoveVideoLista_all()"><i class="fa fa-trash-o"></i></button>`;
                // tn += `</div>`;
                // tn += `</div>`;

            }
        }
        else {
            num = num + 1;
            // var nome_titulo = edt_quebra("'"+atob(listaP[z].title)+"'");
            var nome_titulo_d = edt_quebra(atob(listaP[z].title));
            var nome_titulo = atob(listaP[z].title);
            tn2 += `<div class="row row-sm-12" style="">`;
            tn2 += `<button class="btn btn-primary bli" id="atual_${z}"  title="${atob(listaP[z].title)}" style="text-align:left !important;border-color:black !important;border-width:medium !important" dataurl="${listaP[z].url}">
                            <span style="font-size:15px;" ><i class="fa fa-cogs fa-2x" style="color:red !important" onclick="shm('menu_${z}')"></i>&nbsp<b onclick="PlayVideoLista('${listaP[z].url}', ${z})">${num} ${nome_titulo}</b></span>
                            <div class="row row-sm-12" id="menu_${z}" style="display:none;background-color:black !important">
                                <div class="col col-sm-12">
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">
                                            <img title="${atob(listaP[z].title)}" src="${listaP[z].img}" width="200px" height="150px"></img>
                                        </div>
                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-12">${nome_titulo_d}</div>
                                    </div>
                                    <div class="row row-sm-12" id="fav_${z}">

                                    </div>
                                    <div class="row row-sm-12">
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-up fa-2x" dataurl="${listaP[z].url}" style="color:green !important" onclick="upPlayList(${z})"></i><br>&nbsp;Arriba&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-arrow-circle-o-down fa-2x" dataurl="${listaP[z].url}" style="color:blue !important" onclick="downPlayList(${z})"></i><br>&nbsp;Abajo&nbsp</div>
                                        <div class="col col-sm-2" style="font-size:15px;" ><i class="fa fa-times fa-2x" style="color:red !important" onclick="removePlayList('atual_${z}')"></i><br>&nbsp;Eliminar&nbsp</div>
                                    </div>
                                </div>
                            </div>
                        </button>`;
            tn2 += `</div>`;

        }
    }

    tn2 += `</div>`;
    // tn += `</div>`;
    $('#controle').html(tn);
    // setTimeout(function () {
    $("#playerMin").show();
    if (loopI) {
        $('#loopl').attr("onclick", "player_loop(0)").attr("class", "btn btn-success");
    }
    else {
        $('#loopl').attr("onclick", "player_loop(1)").attr("class", "btn btn-danger");
    }
    if (loopL) {
        $('#looph').attr("onclick", "loopLf(false)").attr("class", "btn btn-primary");
    }
    else {
        $('#looph').attr("onclick", "loopLf(true)").attr("class", "btn btn-danger");
    }
    var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
    if (shlista_ != null) {
        shlista = shlista_;
        window.localStorage.setItem("shlista", shlista);
    }
    else {
        window.localStorage.setItem("shlista", shlista);
    }
    if (shlista) {
        $('#listaplay').hide();
        $('#listaSH').attr("onclick", "shLista(2)").attr("class", "btn btn-success");
    }
    else {
        $('#listaplay').show();
        $('#listaSH').attr("onclick", "shLista(1)").attr("class", "btn btn-danger");
    }
    // $('#listaplay').html(tn2).prop("scrollTop", div.prop("scrollHeight"));
    $('#listaplay').html(tn2).prop("scrollTop", $('#listaplay').prop("scrollHeight"));
    $("#atual_" + PLAYERATUAL).focus();

    getReloadLocalF();
    ajustSizeList();
    reloadLF();

    setTimeout(function () {
        var p = $('#bsv_' + volta).position().top;
        $('html,body').animate({ scrollTop: p }, 1000, function () { $('#bsv_' + volta).focus(); });
        $('#icoCheckv_' + volta).css("color", "#67ff00");
        $('#btnv_' + volta).css("background-color", "brown");
        $('#removerAll_' + volta).show();
        // btnv_
        // volta
    }, 2000)
    // }, 1000)
    playlist = listaP;
    var mplayer = parseBoolean(window.localStorage.getItem("mplayer"));
    if (mplayer != null) {
        expandPlayer = mplayer;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    else {
        expandPlayer = true;
        window.localStorage.setItem("mplayer", expandPlayer);
    }
    if (expandPlayer) {
        minMax(2);
    }
    else {
        minMax(1);
    }
    var shlista_ = parseBoolean(window.localStorage.getItem("shlista"));
    if (shlista_ != null) {
        shlista = shlista_;
        window.localStorage.setItem("shlista", shlista_);
    }
    else {
        window.localStorage.setItem("shlista", shlista);
    }
    // getReloadLocalF();
    // ajustSizeList();

}

function shm(id) {
    var stado = $('#' + id).css("display");
    if (stado == "none") {
        $('#' + id).show();
    }
    else {
        $('#' + id).hide();
    }
}

function edt_quebra(nome_titulo) {
    var st = nome_titulo.split("");
    var nome_titulo_l = st.length;
    var nome_titulo_a = "";
    var conten = 40;
    var conten2 = 204

    for (var j = 0; j < nome_titulo_l; j++) {
        if (conten > (nome_titulo_l - 1)) {
            conten = nome_titulo_l;
        }
        if (j < conten) {
            nome_titulo_a += `${nome_titulo[j]}`;
            if (j == (conten - 1)) {
                nome_titulo_a += `<br>`;
                conten = (conten * 2) + 4;
                if (conten > nome_titulo_l) {
                    conten = nome_titulo_l;
                }
            }
        }
    }
    return nome_titulo_a;
}

function addVideoLista(id, idPanel, categoria) {
    LISTAYOUTUBE.push(id);
    LISTAYOUTUBECATEGORIA.push(categoria);
    var obj = JSON.stringify(LISTAYOUTUBE);
    var lis = btoa(obj);
    window.localStorage.setItem("listamandragora", lis);
    var objC = JSON.stringify(LISTAYOUTUBECATEGORIA);
    var lisC = btoa(objC);
    window.localStorage.setItem("listamandragoraC", lisC);

    if (LISTAYOUTUBE.length == 1) {
        PlayVideoListaReturn(id, 0, idPanel);
    }
    else {
        reload_list_player5(idPanel);
    }
}

function voltaFocoVideosOption(id) {

}
function removePlayListBlock(id) {
    var urlId = $("#" + id).attr("dataurl");
    var urlX_s = $("#" + id).attr("id");
    var urlX_a = urlX_s.split("_");
    var urlX = urlX_a[1];

    if (LISTAYOUTUBE.length < 2) {
        LISTAYOUTUBE = [];
        $('#listaplay').html("").hide();
        $('#playerMin').html("").hide();
        $('#controle').html("").hide();
        window.localStorage.setItem("listamandragora", null);
        window.localStorage.setItem("listamandragoraC", null);
        player.destroy();
        restoreTitle();
        return;
        $("#" + id).remove();
    }
    else {
        // LISTAYOUTUBE[urlX] = null;
    }

    for (var x = 0; x <= LISTAYOUTUBE.length; x++) {
        if (LISTAYOUTUBE[x] == urlId) {
            LISTAYOUTUBE[x] = null;
        }
    }

    var listaid = LISTAYOUTUBE;
    var aux;
    for (var x = 0; x < listaid.length; x++) {
        // //console.log('X=' + x + ' ' + listaid[x]);
        for (var y = 0; y < listaid.length; y++) {
            // //console.log('	y=' + y + ' ' + listaid[y]);
            if (listaid[x] == null) {
                if (listaid.length > 1) {
                    if (listaid[y] != null) {
                        aux = listaid[x];
                        listaid[x] = listaid[y];
                        listaid[y] = aux;
                    }
                }
            }
        }
    }
    listaid = listaid.reverse();
    var nulls_count = 0;
    for (var z = 0; z <= listaid.length; z++) {
        if (listaid[z] == null) {
            nulls_count++;
        }
    }
    for (var x2 = 0; x2 < nulls_count; x2++) {
        listaid.pop();
    }
    LISTAYOUTUBE = listaid;

    reload_list_player();

}
function removePlayList(id) {
    var urlId = $("#" + id).attr("dataurl");
    var urlX_s = $("#" + id).attr("id");
    var urlX_a = urlX_s.split("_");
    var urlX = urlX_a[1];

    if (LISTAYOUTUBE.length == 1) {
        LISTAYOUTUBE = [];
        LISTAYOUTUBECATEGORIA = [];
        $('#listaplay').html("").hide();
        $('#playerMin').html("").hide();
        $('#controle').html("").hide();
        window.localStorage.setItem("listamandragora", null);
        window.localStorage.setItem("listamandragoraC", null);
        player.destroy();
        restoreTitle();
        $('.checkV').css("color", 'lightgrey');
        return;
    }
    else {
        var qtdEx = 1;
        LISTAYOUTUBE[urlX] = null;
        LISTAYOUTUBECATEGORIA[urlX] = null;
        var painelImg = listaP[urlX].x1;
        $('#removerAll_' + painelImg).hide();
        $('#icoCheckv_' + painelImg).css("color", "lightgrey");
    }

    var listaid = LISTAYOUTUBE;
    var aux;
    var listaidC = LISTAYOUTUBECATEGORIA;
    var auxC;
    for (var x = 0; x < listaid.length; x++) {
        for (var y = 0; y < listaid.length; y++) {
            if (listaid[x] == null) {
                if (listaid.length > 1) {
                    if (listaid[y] != null) {
                        aux = listaid[x];
                        listaid[x] = listaid[y];
                        listaid[y] = aux;

                        auxC = listaidC[x];
                        listaidC[x] = listaidC[y];
                        listaidC[y] = auxC;
                    }
                }
            }
        }
    }

    // listaid = listaid.reverse();
    // listaidC = listaidC.reverse();
    var nulls_count = 0;
    for (var z = 0; z < listaid.length; z++) {
        if (listaid[z] == null) {
            nulls_count++;
        }
    }
    for (var x2 = 0; x2 < nulls_count; x2++) {
        listaid.shift();
        listaidC.shift();
    }

    setTimeout(function () {
        LISTAYOUTUBE = listaid;
        LISTAYOUTUBECATEGORIA = listaidC;
        var obj = JSON.stringify(LISTAYOUTUBE);
        var lis = btoa(obj);
        window.localStorage.setItem("listamandragora", lis);
        var objC = JSON.stringify(LISTAYOUTUBECATEGORIA);
        var lisC = btoa(objC);
        window.localStorage.setItem("listamandragoraC", lisC);
        reload_list_player();
    }, 2000)

}
function removePlayListNE(id) {
    var n = parseInt(window.localStorage.getItem("tocando"));
    if (n != null) {
    }
    else {
        n = 0;
        window.localStorage.setItem("tocando", 0);
    }
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        if (LISTAYOUTUBE[x] == id) {
            LISTAYOUTUBE[x] = null;
            if (x == n) {
                if ((n - 1) > 0) {
                    PLAYERATUAL = (n - 1);
                    window.localStorage.setItem("tocando", PLAYERATUAL);
                }

            }
        }
    }
    var listaid = LISTAYOUTUBE;
    var aux;
    for (var x = 0; x < listaid.length; x++) {
        // //console.log('X=' + x + ' ' + listaid[x]);
        for (var y = 0; y < listaid.length; y++) {
            // //console.log('	y=' + y + ' ' + listaid[y]);
            if (listaid[x] == null) {
                if (listaid.length > 1) {
                    if (listaid[y] != null) {
                        aux = listaid[x];
                        listaid[x] = listaid[y];
                        listaid[y] = aux;
                    }
                }
            }
        }
    }
    listaid = listaid.reverse();
    var nulls_count = 0;
    for (var z = 0; z < listaid.length; z++) {
        if (listaid[z] == null) {
            nulls_count++;
        }
    }
    for (var x2 = 0; x2 < nulls_count; x2++) {
        listaid.pop();
    }
    LISTAYOUTUBE = listaid;

    reload_list_player();

}

function removePlayListNEA(id) {
    var n = parseInt(window.localStorage.getItem("tocando"));
    if (n != null) {
    }
    else {
        n = 0;
        window.localStorage.setItem("tocando", 0);
    }
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        if (LISTAYOUTUBE[x] == id) {
            LISTAYOUTUBE[x] = null;
            if (x == n) {
                if ((n - 1) > 0) {
                    PLAYERATUAL = (n - 1);
                    window.localStorage.setItem("tocando", PLAYERATUAL);
                }

            }
        }
    }
    var listaid = LISTAYOUTUBE;
    var aux;
    for (var x = 0; x < listaid.length; x++) {
        // //console.log('X=' + x + ' ' + listaid[x]);
        for (var y = 0; y < listaid.length; y++) {
            // //console.log('	y=' + y + ' ' + listaid[y]);
            if (listaid[x] == null) {
                if (listaid.length > 1) {
                    if (listaid[y] != null) {
                        aux = listaid[x];
                        listaid[x] = listaid[y];
                        listaid[y] = aux;
                    }
                }
            }
        }
    }
    listaid = listaid.reverse();
    var nulls_count = 0;
    for (var z = 0; z < listaid.length; z++) {
        if (listaid[z] == null) {
            nulls_count++;
        }
    }
    for (var x2 = 0; x2 < nulls_count; x2++) {
        listaid.pop();
    }
    LISTAYOUTUBE = listaid;

    reload_list_player3();

}

function removePlayListNE4(id) {
    var n = parseInt(window.localStorage.getItem("tocando"));
    if (n != null) {
    }
    else {
        n = 0;
        window.localStorage.setItem("tocando", 0);
    }
    for (var x = 0; x < LISTAYOUTUBE.length; x++) {
        if (LISTAYOUTUBE[x] == id) {
            LISTAYOUTUBE[x] = null;
            if (x == n) {
                if ((n - 1) > 0) {
                    PLAYERATUAL = (n - 1);
                    window.localStorage.setItem("tocando", PLAYERATUAL);
                }

            }
        }
    }
    var listaid = LISTAYOUTUBE;
    var aux;
    for (var x = 0; x < listaid.length; x++) {
        // //console.log('X=' + x + ' ' + listaid[x]);
        for (var y = 0; y < listaid.length; y++) {
            // //console.log('	y=' + y + ' ' + listaid[y]);
            if (listaid[x] == null) {
                if (listaid.length > 1) {
                    if (listaid[y] != null) {
                        aux = listaid[x];
                        listaid[x] = listaid[y];
                        listaid[y] = aux;
                    }
                }
            }
        }
    }
    listaid = listaid.reverse();
    var nulls_count = 0;
    for (var z = 0; z < listaid.length; z++) {
        if (listaid[z] == null) {
            nulls_count++;
        }
    }
    for (var x2 = 0; x2 < nulls_count; x2++) {
        listaid.pop();
    }
    LISTAYOUTUBE = listaid;

    reload_list_player4();

}

function PlayVideoLista(id, n) {

    listapA = id;
    PLAYERATUAL = n;
    window.localStorage.setItem("tocando", n);
    window.localStorage.setItem("s", 0);
    var ida = id.split("embed/");
    var idC = ida[1];
    onYouTubeIframeAPIReady(idC);
    setTimeout(function () {
        reload_list_player();
    }, 2000)

}
function PlayVideoListaReturn(id, n, idPanel) {

    listapA = id;
    PLAYERATUAL = n;
    window.localStorage.setItem("tocando", n);
    window.localStorage.setItem("s", 0);
    var ida = id.split("embed/");
    var idC = ida[1];
    onYouTubeIframeAPIReady(idC);
    // setTimeout(function () {
    reload_list_player5(idPanel);
    // }, 2000)

}
function PlayVideoListaP(id, n) {

    listapA = id;
    PLAYERATUAL = n;
    window.localStorage.setItem("tocando", n);
    window.localStorage.setItem("s", 0);
    var ida = id.split("embed/");
    var idC = ida[1];
    onYouTubeIframeAPIReady(idC);
    setTimeout(function () {
        reload_list_player4();
    }, 2000)

}
function PlayVideoListaF(id, n, se) {
    var s = $('#' + se).val();

    listapA = id;
    PLAYERATUAL = n;
    window.localStorage.setItem("tocando", n);
    window.localStorage.setItem("s", s);
    var ida = id.split("embed/");
    var idC = ida[1];
    onYouTubeIframeAPIReadyA(idC, s);
    setTimeout(function () {
        reload_list_player4();
        player.seekTo(s, true);
    }, 2000)

}
function PlayVideoListaA(id, n, s) {

    // if(id != ""){
    listapA = id;
    PLAYERATUAL = n;
    // window.localStorage.setItem("tocando",n);
    var ida = id.split("embed/");
    var idC = ida[1];
    // onYouTubeIframeAPIReady(idC);
    onYouTubeIframeAPIReadyA(idC, s);
    // reload_list_player();   
    // }

}
function addnman() {
    var urlnman = $('#incnman').val();

}
function form_n_mandragora() {
    var tn = "";
    tn += `<input type="text" id="incnman" class="form-control" style="width:150px"/><button onclick="addnman()"><i class="fa fa-plus"></i></button>`;
}
function pp(i) {
    var btnplayi = $("#pp").children("i").attr("class");
    var btnplayo = $("#pp").attr("onclick");
    if (i == 1) {
        if (btnplayi == "fa fa-pause") {
            player.pauseVideo();
            $("#pp").children("i").attr("class", "fa fa-play");
            $("#pp").attr("onclick", "pp(1)").attr("class", "btn btn-danger").attr("title", "Play");
            $("#ppA").children("i").attr("class", "fa fa-play");
            $("#ppA").attr("onclick", "pp(1)").attr("class", "btn btn-danger").attr("title", "Play");
            var n = player.getCurrentTime();
            window.localStorage.setItem("tocando", PLAYERATUAL);
            window.localStorage.setItem("s", n);
        }
        else {
            player.playVideo();
            $("#pp").children("i").attr("class", "fa fa-pause");
            $("#pp").attr("onclick", "pp(1)").attr("class", "btn btn-success").attr("title", "Pause");
            $("#ppA").children("i").attr("class", "fa fa-pause");
            $("#ppA").attr("onclick", "pp(1)").attr("class", "btn btn-success").attr("title", "Pause");
        }
    }
    else if (i == 2) {
        player.pauseVideo();
        $("#pp").children("i").attr("class", "fa fa-play");
        $("#pp").attr("onclick", "pp(1)").attr("class", "btn btn-danger").attr("title", "Play");
        $("#ppA").children("i").attr("class", "fa fa-play");
        $("#ppA").attr("onclick", "pp(1)").attr("class", "btn btn-danger").attr("title", "Play");
        var n = player.getCurrentTime();
        window.localStorage.setItem("tocando", PLAYERATUAL);
        window.localStorage.setItem("s", n);
    }
    else if (i == 3) {
        player.playVideo();
        $("#pp").children("i").attr("class", "fa fa-pause").attr("class", "btn btn-success").attr("title", "Pause");
        $("#pp").attr("onclick", "pp(1)");
        $("#ppA").children("i").attr("class", "fa fa-pause").attr("class", "btn btn-success").attr("title", "Pause");
        $("#ppA").attr("onclick", "pp(1)");
    }
}
function ProximoVideoLista(id, n) {
    PlayVideoLista(id, n);
}
function AnteriorVideoLista(id, n) {
    PlayVideoLista(id, n);
}

function recupera_lista() {
    // alert("teste");
    var lisSV = window.localStorage.hasOwnProperty("listamandragora");
    var lisCV = window.localStorage.hasOwnProperty("listamandragoraC");
    // var n = window.localStorage.getItem("tocando");
    // var s = window.localStorage.getItem("s");
    if ((lisSV) && (lisCV)) {
        var lisS = window.localStorage.getItem("listamandragora");
        var lisC = window.localStorage.getItem("listamandragoraC");
        // alert("existe");
        if ((lisS != "") && (lisC != "")) {
            // alert("tem coisa");
            LISTAYOUTUBE = JSON.parse(atob(lisS));
            LISTAYOUTUBECATEGORIA = JSON.parse(atob(lisC));
            if (LISTAYOUTUBE.length > 0) {
                $('#baseplayer').show();
                // PlayVideoListaA(LISTAYOUTUBE[n],n, s);
                reload_list_player2();
                // for(var x=0;x < LISTAYOUTUBE.length;x++){
                //     addVideoListaA(LISTAYOUTUBE[x]);
                // }
            }
        }
    }
    else {
        $('#baseplayer').hide();
    }
}

var done = false;
function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING) {
        if (beforeS) {
            var s = parseInt(window.localStorage.getItem("s"));
            player.seekTo(s, true);
            reload_list_player();
            beforeS = false;
        }
        else {
            var s = player.getCurrentTime();
            window.localStorage.setItem("s", s);
        }
        // //console.log("O player está executando");
    } else if (event.data == YT.PlayerState.PAUSED) {
        if (!focused) {
            player.playVideo();
        }
        // //console.log("O player foi pausado");
    }
    else if (event.data == "0") {
        if (LISTAYOUTUBE.length == (PLAYERATUAL + 1)) {
            var y = 0;
            PLAYERATUAL = 0;
            if (loopL) {
                PlayVideoListaP(LISTAYOUTUBE[y], y);
            }
        }
        else {
            if (!loopI) {
                var y = PLAYERATUAL + 1;
                PLAYERATUAL++;
                PlayVideoListaP(LISTAYOUTUBE[y], y);
            }
            else {
                var y = PLAYERATUAL;
                PLAYERATUAL;
                PlayVideoListaP(LISTAYOUTUBE[y], y);
            }
        }
        // //console.log("O video acabou");

        if (!focused) {
            player.playVideo();
        }
    }
    else if (event.data == "5") {
        if (timer != undefined) {
            restoreTitle();
        }
    }
    //   if(player.getCurrentTime() > 0){
    //     //console.log("seg "+player.getCurrentTime());
    //   }
    //   else if (event.data == YT.PlayerState.UNSTARTED) {
    //     //console.log("O player não pode ser iniciado");
    //   }

    //   //console.log("Mudou o estado",event.data)
    //   //console.log("Estado do player", YT.PlayerState);
}


