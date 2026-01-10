class MyPlayY {
    #id;
    #nome;
    #url;
    #playlistLocal;
    #playlist = [];
    constructor() {
        var tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        var firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        var tn = `  <div class="row row-sm-2 mx-auto" id="player">
                            </div>
                            <div class="row row-sm-4 panel panel-primary mx-auto" id="playerMin" style="font-size:medium;font-weight:bold">
                            </div>
                            <div class="row row-sm-4 panel panel-primary mx-auto" style="display:none" id="saveFormT">
                            </div>
                            <div class="row row-sm-4 mx-auto" id="controle">
                            </div>
                           `;
        $('#baseplayer').html(tn);
    }
    setId(id){
        this.#id = id;
    }
    getId(){
        return this.#id;
    }
    setNome(nome){
        this.#nome = nome;
    }
    getNome(){
        return this.#nome;
    }
    setUrl(url){
        this.#url = url;
    }
    getUrl(){
        return this.#url;
    }
    getLocalPlayListExite(){
        if (sessionStorage.getItem('myplaylist') !== null) {
            return true;
        } else {
            return false;
        }
    }
    getLocalPlayList(){
        if (this.getLocalPlayListExite()) {
            this.#playlistLocal = sessionStorage.getItem('myplaylist');
            return true;
        } else {
            return false;
        }
    }
    setLocalPlayList(){
        sessionStorage.setItem('myplaylist', this.#playlistLocal);
    }
    bsToJObLocalPlayList(){
        // bs64 to Json to Object Javascript
        if(this.getLocalPlayList()){
            this.#playlist = JSON.parse(atob(this.#playlistLocal));
            return true;
        } else {
            return false;
        }
    }
    jObToBsLocalPlayList(){
        // bs64 to Json to Object Javascript
        this.#playlistLocal = btoa(JSON.stringify(this.#playlist));
        this.setLocalPlayList();
    }
    getPlayList(){
        return this.#playlist;
    }
    setOrdemPlaylist(){
        ORDEMLISTAYOUTUBE = [];
        for(var x=0;x < LISTAYOUTUBE.length;x++){
            let itemLista = LISTAYOUTUBE[x].id;
            ORDEMLISTAYOUTUBE.push(itemLista);
        }
    }
    setPlayList(){
        if (this.bsToJObLocalPlayList()) {
            if(this.#playlist != ''){
                let tamanhoL = this.#playlist.length;
                let proximoId = (this.#playlist[(tamanhoL -1)].id)+1;
                let newMusic = {'id' : proximoId, 'nome' : this.getNome(), 'url' : this.getUrl()};
                this.#playlist.push(newMusic);
                this.jObToBsLocalPlayList();
                LISTAYOUTUBE = [];
                LISTAYOUTUBE = this.getPlayList();
                this.setOrdemPlaylist();
                this.add_item_play_list(newMusic);

            }
        }
        else{
            let newMusic = {'id' : 1, 'nome' : this.getNome(), 'url' : this.getUrl()};
            this.#playlist.push(newMusic);
            this.jObToBsLocalPlayList();
            LISTAYOUTUBE = [];
            LISTAYOUTUBE = this.getPlayList();
            this.setOrdemPlaylist();
            this.add_item_play_list(newMusic);
        }
    }
    setAutoPlayList(){
        if (this.bsToJObLocalPlayList()) {
            if(this.#playlist != ''){
                let tamanhoL = this.#playlist.length;
                for(var x=0;x < tamanhoL;x++){
                    let newMusic = {'id' : this.#playlist[x].id, 'nome' : this.#playlist[x].nome, 'url' : this.#playlist[x].url};
                    this.jObToBsLocalPlayList();
                    LISTAYOUTUBE = [];
                    LISTAYOUTUBE = this.getPlayList();
                    this.setOrdemPlaylist();
                    this.add_item_play_list(newMusic);
                }
            }
        }
    }
    removeMusicaPlayList(id){
        if (this.bsToJObLocalPlayList()) {
            if(this.#playlist != ''){
                this.#playlist = this.#playlist.filter(item => item.id !== id);
                let tamanhoL = this.#playlist.length;
                for(var x=0;x < tamanhoL;x++){
                    let newMusic = {'id' : this.#playlist[x].id, 'nome' : this.#playlist[x].nome, 'url' : this.#playlist[x].url};
                    this.jObToBsLocalPlayList();
                    LISTAYOUTUBE = [];
                    LISTAYOUTUBE = this.getPlayList();
                    this.setOrdemPlaylist();
                    $('#listaplay').html('');
                    this.add_item_play_list(newMusic);
                }
            }
        }
        return id;
        // const lista = [
        //     { id: 1, nome: 'Item 1' },
        //     { id: 2, nome: 'Item 2' },
        //     { id: 3, nome: 'Item 3' }
        // ];
        
        // // Remover o item com id 2
        // const novaLista = lista.filter(item => item.id !== 2);
        
        // console.log(novaLista);
        
    }
    onPlayerReady(event) {
        event.target.playVideo();
    }   
    onYouTubeIframeAPIReady(IdV){
        if (IdV != undefined) {
            if ($('#player').html() != undefined) {
                $('#player').remove();
                $('#baseplayer').html("");
                var tn = `  <div class="row row-sm-2 mx-auto" id="player">
                            </div>
                            <div class="row row-sm-4 panel panel-primary mx-auto" id="playerMin" style="font-size:medium;font-weight:bold">
                            </div>
                            <div class="row row-sm-4 mx-auto" id="controle">
                            </div>
                           `;
                $('#baseplayer').html(tn);
            }
            let opts = {
                height: '220',
                width: '300',
                videoId: IdV,
                autoplay: 1,
                fs: "0",
                iv_load_policy: "3",
                rel: "0",
                events: {
                    'onReady': this.onPlayerReady,
                    'onStateChange': this.onPlayerStateChange
                }
            };
            player = new YT.Player('player', opts);           
        }
    }
    playVideo(id){
        TOCANDO = id;
        let itemLista = LISTAYOUTUBE.filter(item => item.id == id);
        this.onYouTubeIframeAPIReady(itemLista[0].url);
    }
    onPlayerStateChange(event) {
        if (event.data == YT.PlayerState.PLAYING) {
            // if (beforeS) {
            //     var s = parseInt(window.localStorage.getItem("s"));
            //     player.seekTo(s, true);
            //     reload_list_player();
            //     beforeS = false;
            // }
            // else {
            //     var s = player.getCurrentTime();
            //     window.localStorage.setItem("s", s);
            // }
            // //console.log("O player está executando");
        } else if (event.data == YT.PlayerState.PAUSED) {
            // if (!focused) {
            //     player.playVideo();
            // }
            // //console.log("O player foi pausado");
        }
        else if (event.data == "0") {
            let posItemListaTocando = ORDEMLISTAYOUTUBE.indexOf(TOCANDO);
            if((posItemListaTocando + 1) > ORDEMLISTAYOUTUBE.length){
                let itemListaProximo = ORDEMLISTAYOUTUBE[0];
                playVideo(itemListaProximo);
            }
            else{
                let itemListaProximo = ORDEMLISTAYOUTUBE[(posItemListaTocando + 1)];
                playVideo(itemListaProximo);
            }
            
            // if (LISTAYOUTUBE.length == (TOCANDO + 1)) {

                // var y = 0;
                // TOCANDO = 0;
                // if (loopL) {
                    // PlayVideoListaP(LISTAYOUTUBE[], y);
                // }
            // }
            // else {
                // if (!loopI) {
                //     var y = PLAYERATUAL + 1;
                //     PLAYERATUAL++;
                //     PlayVideoListaP(LISTAYOUTUBE[y], y);
                // }
                // else {
                //     var y = PLAYERATUAL;
                //     PLAYERATUAL;
                //     PlayVideoListaP(LISTAYOUTUBE[y], y);
                // }
            // }
            // //console.log("O video acabou");
    
            // if (!focused) {
            //     player.playVideo();
            // }
        }
        else if (event.data == "5") {
            // if (timer != undefined) {
                // restoreTitle();
            // }
        }
    }
    add_item_play_list(newItem){
        let id_newItem = newItem.id; 
        let nome_newItem = newItem.nome; 
        let url_newItem = newItem.url; 
        var tn = `
                <div id="container_p${id_newItem}" class="panel panel-primary col-sm-12 col-md-6 col-lg-4 col-xl-4 camada_list_0" >
                    <div class="panel panel-primary row camada_list_1">
                        <div class="col camada_list_2">
                            <div class="btn btn-danger row camada_list_3" id="btnv_p${id_newItem}">

                                <div id="img_p${id_newItem}" class="row camada_dv_img_0" onclick="mostra_opc_video(${id_newItem})">
                                    <span id="imgS_p${id_newItem}" class="container-fluid col-sm-12 panel camada_sp_img_1">
                                        <img id="imgV_p${id_newItem}" title="${nome_newItem}" src="https://i.ytimg.com/vi/${url_newItem}/mqdefault.jpg" class="container-fluid col-sm-12 img_play_list">
                                    </span>
                                </div>

                                <div id="opc_p${id_newItem}" class="row container_opt_item_play_list">
                                    <button class="btn btn-success container-fluid col col-sm-12 btn_play_item_list" title="Play" onclick="PLAYY.playVideo(${id_newItem})">
                                        <i class="fa fa-play"></i>
                                    </button>
                                    <button id="removerAll_p${id_newItem}" class="btn btn-danger container-fluid col col-sm-12 btn_remove_item_list" title="Remover" onclick="PLAYY.RemoveVideoLista(${id_newItem})">
                                        <i class="fa fa-times"></i>
                                    </button>
                                    <button class="btn btn-warning container-fluid col col-sm-12 btn_volta_opt_item_list" title="Voltar" onclick="volta_opc_video(${id_newItem})">
                                        <i class="fa fa-reply"></i>
                                    </button>
                                </div>

                                <span class="col col-sm-12 col-md-12 col-lg-12 col-xl-12 text-truncate container_title_item_list">
                                    ${nome_newItem}
                                </span>

                            </div>
                        </div>
                    </div>
                </div>
                `;
                $('#listaplay').append(tn);
    }
}


