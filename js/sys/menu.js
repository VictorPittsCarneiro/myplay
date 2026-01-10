class Menu {
    constructor() {
        this.id = [];
        this.nome = [];
        this.key = [];
        this.dados = [];
    }

    retira_acentos_m(str) {

        com_acento = `ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝŔÞßàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿŕ`;
    
        sem_acento = "AAAAAAACEEEEIIIIDNOOOOOOUUUUYRsBaaaaaaaceeeeiiiionoooooouuuuybyr";
        novastr = "";
        for (i = 0; i < str.length; i++) {
            troca = false;
            for (a = 0; a < com_acento.length; a++) {
                if (str.substr(i, 1) == com_acento.substr(a, 1)) {
                    novastr += sem_acento.substr(a, 1);
                    troca = true;
                    break;
                }
            }
            if (troca == false) {
                novastr += str.substr(i, 1);
            }
        }
        return novastr;
    }

    estrutura_btn_menu(menuP) {
        var funcao = "";
        var marc = "";
        var keyMenu = "";
        var nomeMenuK = "";
        var nome_k = menuP.nome_ps_menu;
        var nome_k_a = nome_k.split("");
        var valNome = true;
        var caractere = "";

        AUTEN.menu.dados.push(menuP);
        if(menuP.funcao_ps_menu != ""){
            funcao = menuP.funcao_ps_menu;
        }
        else{
            funcao = "menu_desh_get('" + menuP.id_uk_ps_menu + "', '" + menuP.nome_ps_menu + "')";
            marc = `<i class="fa fa-folder-open" style="position:absolute;float:left"></i>`;
        }
        var id_menu = menuP.id_uk_ps_menu;
        

        nomeMenuK = menuP.nome_ps_menu;
        var tn = `<div oncontextmenu="return false" class="col-sm-2 panel-heading btn-primary edtmn" id="${id_menu}" style="border-radius:15px !important; margin-left:5px;margin-top:5px" onclick="${funcao}" >
        ${marc}
                <div class="row" align="center">
                  <i class="${menuP.ps_icone} fa-5x" placeholder="${menuP.descricao_ps_menu}"></i>
                    <div>${nomeMenuK}</div>
            </div>
        </div>
`;


        return tn;
    }
    menuDesh(menu) {
        var resposta = "";
        for (var x = 0; x < menu.respo.length; x++) {
            resposta += this.estrutura_btn_menu(menu.respo[x]);
        }

        // console.log(resposta);
        return resposta;
    }
}