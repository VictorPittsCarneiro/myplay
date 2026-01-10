class Ender {
    ender() {
        // this.en = '../api/';
        var h = window.location.href;
        var s = h.split('://');
        //this.en = 'https://mybestdiana.destacapara.com.br/api/';
        if (s[0] == "http") {
            this.en = 'http://192.168.1.120:89/api/';
            // this.en = 'http://192.168.10.124:90/api/';
        }
        return this.en;
    }
    loc() {
        var h = window.location.href;
        var p = h.split('?');
        if (p[1] != undefined) {
            this.url_k = p[0];
            // if((p[1] == "al")&&(!REFGLOBALEXEC['al'])){
            //     setTimeout(function(){
            //         seleciona_aba(9, 'Login | Registro');
            //         inicia_aba(9);
            //         // AUTEN.form_login_aluno();
            //         $('#email').focus();
            //         REFGLOBALEXEC['al'] = true;
            //     },5000)
            // }
            // else if((p[1].indexOf("cert") != -1)&&(!REFGLOBALEXEC['cert'])){
            //     REFGLOBALEXEC['cert'] = true;
            //     var varia = p[1].split("=");
            //     if(varia[0] == "cert"){ 
            //         setTimeout(function(){
            //             var en = ender();
            //             $.ajax({
            //                 type: "POST",
            //                 url: en,
            //                 dataType: "json",
            //                 data: { 'cert': varia[1], 'funcao_exe': 'show_ref_cert()' },
            //             })
            //             .done(function( msg ) {
            //                 // 
            //             })
            //             .fail(function() {
            //             })
            //             .always(function(msg) {
            //             });
                        
            //         },5000)
            //     }
            // }
            // else{
                
            // }
            return this.url_k;
        } else {
            this.url_k = h;
            return this.url_k;
        }

    }
}