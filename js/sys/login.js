class Login {
    constructor() {
        this.ende = new Ender;
        this.menu = new Menu;
        this.en = this.ende.ender();
        this.url_k = this.ende.loc();
    }
    logi() {
        var email = $('#inEmail').val();
        var senha = $('#inPassword').val();

        if ((email != "") && (senha != "")) {

            var url_in = this.en;
            
            $.ajax({
                type: "POST",
                url: url_in,
                dataType: "json",
                data: { 'email_ps_usuario': email, 'senha_ps_usuario': senha, 'funcao_exe': 'logi()' },
            })
                .done(function (msg) {
                    if ((msg != null) && (msg.respo[0].validade != "N")) {
                        var tn, user, menu, perfil;
                        menu = msg.respo2;
                        for (var i = 0; i < msg.respo.length; i++) {
                            tn = msg.respo[0].tk_ps_usuario;
                            user = msg.respo[0].usuario_ps_usuario;
                            perfil = msg.respo[0].perfil;
                        }
                        if (i > 0) {                      
                            set_reload_cook(AUTEN.url_k,tn);
                            $('#inEmail').val('');
                            $('#inPassword').val('');
                            $('body').removeClass('bg-dark').addClass('bg-light');
                            $('#layoutAuthentication').addClass('bg-dark');
                            $('#layoutAuthentication').hide(500);
                            $('#navCabecalho').show(500);
                            base_abas();
                            var htmlMenu = AUTEN.menu.menuDesh(msg.respo[0].menu);
                            mais_abas(htmlMenu, "Minha Area");
                            var iuser = '<a class="dropdown-item" style="color: white !important;"><i class="fas fa-user-circle"></i>&nbsp;'+user+'</a>';
                            var iperf = '<a class="dropdown-item" style="color: white !important;"><i class="fa fa-unlock-alt"></i>&nbsp;'+perfil+'</a>';
                            setTimeout(function () {
                                $('#user_name').html(iuser);
                                $('#user_perfil').html(iperf);
                                // form_btn_mic();
                                // form_ocorrencia();
                            }, 3000);                      
                        }
                    } else {
                        moda2_("ALERTA", "USUARIO OU SENHA INCORRETOS!");
                        setTimeout(function () {
                            // window.location.href = "";
                        }, 3000)
                    }

                })
                .fail(function () {
                    moda2_("ALERTA", "USUARIO OU SENHA INCORRETOS!");
                    $('#navCabecalho').hide(500);
                    $('#layoutAuthentication').show(500);
                })
                .always(function () { });
        } else {
            moda2_("ALERTA", "PREENCHA TODOS OS CAMPOS!");
            $('#navCabecalho').hide(500);
            $('#layoutAuthentication').show(500);
        }
    }
    logi_cook() {
        var form = new FormData();
        var cook = $.cookie(AUTEN.url_k + "l");
        if ((cook == "null") || (cook == undefined)) {
            $('#navCabecalho').hide(500);
            $('#layoutAuthentication').show(500);
            $('#user_name').html("");
            $('#user_perfil').html("");
        } else {
            form.append('cook', cook);
            var parm = 'cook';
            form.append('pa', parm);
            var cook = $.cookie(AUTEN.url_k + "l");
            form.append('cook', cook);
            var funcao_exe = 'logi_cook()';
            form.append('funcao_exe', funcao_exe);
            var url_in = this.en;
            
            $.ajax({
                type: "POST",
                url: url_in,
                dataType: "json",
                data: { 'cook': cook, 'funcao_exe': funcao_exe },
            })
                .done(function (msg) {
                    if ((msg != null) && (msg.respo[0].validade != "N")) {
                        var tn, user, menu, perfil;
                        menu = msg.respo2;
                        for (var i = 0; i < msg.respo.length; i++) {
                            tn = msg.respo[0].tk_ps_usuario;
                            user = msg.respo[0].usuario_ps_usuario;
                            perfil = msg.respo[0].perfil;
                        }
                        if (i > 0) {
                            set_reload_cook(AUTEN.url_k,tn);
                            $('#inEmail').val('');
                            $('#inPassword').val('');
                            $('#layoutAuthentication').hide(500);
                            $('#navCabecalho').show(500);
                            $('body').removeClass('bg-dark').addClass('bg-light');
                            $('#layoutAuthentication').addClass('bg-dark');
                            base_abas();                 
                            var htmlMenu = AUTEN.menu.menuDesh(msg.respo[0].menu);
                            mais_abas(htmlMenu, "Minha Area");
                            var iuser = '<a class="dropdown-item" style="color: white !important;"><i class="fas fa-user-circle"></i>&nbsp;'+user+'</a>';
                            var iperf = '<a class="dropdown-item" style="color: white !important;"><i class="fa fa-unlock-alt"></i>&nbsp;'+perfil+'</a>';
                            setTimeout(function () {
                                $('#user_name').html(iuser);
                                $('#user_perfil').html(iperf);
                                // form_btn_mic();
                                // form_ocorrencia();
                            }, 3000);
                        }
                    } else {
                        moda2_("ALERTA", "AUTENTICAÇÃO EXPIRADA!");
                        $('#navCabecalho').hide(500);
                        $('#layoutAuthentication').show(500);
                        $('#user_name').html("");
                        $('#user_perfil').html("");
                    }
                })
                .fail(function () {
                    moda2_("ALERTA", "AUTENTICAÇÃO EXPIRADA!");
                    $('#navCabecalho').hide(500);
                    $('#layoutAuthentication').show(500);
                    $('#user_name').html("");
                    $('#user_perfil').html("");
                })
                .always(function () { });
        }
    }

    formEsqueciMinhaSenha() {
        this.tm.tmstop();
        var template;
        jQuery.ajaxSetup({ async: false });
        jQuery.get('template/esqueciSenha.html', function (data) {
            template = data;
        }, 'html');
        var tn = "<div id=\"form_login\"></div>";
        moda9("ESQUECI MINHA SENHA", tn);
        
        $.tmpl(template, {}).appendTo("#form_login");
    }
    form_cadastro() {
        this.tm.tmstop();
        var template;
        jQuery.ajaxSetup({ async: false });
        jQuery.get('template/cadastro.html', function (data) {
            template = data;
        }, 'html');
        var tn = "<div id=\"form_login\"></div>";
        moda9("CADASTRO", tn);
        setTimeout(function () {
            formta_cpf('auto_empresas_cnpj_auto_empresas');
        }, 500)
        $.tmpl(template, {}).appendTo("#form_login");
        $('#form_cad').keypress(function (e) {
            if (e.wich == 13 || e.keyCode == 13) {
                this.cadastrar();
                $("#myModal2").modal('hide');
            }
        });

    }
  

    cadastrar() {
        var url_in = this.en;
        var usuario_ps_usuario = $("#nome").val();
        var email_ps_usuario = $("#email").val();
        if (email_ps_usuario == "") {
            alert("E-mail é necessário");
            return;
        }
        var senha_ps_usuario = $("#senha").val();
        var resenha_ps_usuario = $("#resenha").val();
        if (senha_ps_usuario != resenha_ps_usuario) {
            alert("Senha Não confere");
            $("#senha").focus();
            return;
        }
        var tipo = $('#tipo').val();
        var g_recaptcha_response = $('#g-recaptcha-response').val();
        if (g_recaptcha_response == "") {
            // alert("Você é um robô?");
            // return;
        }

        var nome_auto_empresas = $('#auto_empresas_nome_auto_empresas').val();
        var ie_auto_empresas = "";
        var razao_social_auto_empresas = "";
        var cnpj_auto_empresas = "";
        // var ie_auto_empresas = $('#auto_empresas_ie_auto_empresas').val();
        // var razao_social_auto_empresas = $('#auto_empresas_razao_social_auto_empresas').val();
        // var cnpj_auto_empresas = $('#auto_empresas_cnpj_auto_empresas').val();

        $.ajax({
            type: "POST",
            url: url_in,
            dataType: "json",
            data: { 'tipo': tipo, 'nome_auto_empresas': nome_auto_empresas, 'ie_auto_empresas': ie_auto_empresas, 'razao_social_auto_empresas': razao_social_auto_empresas, 'cnpj_auto_empresas': cnpj_auto_empresas, 'usuario_ps_usuario': usuario_ps_usuario, 'email_ps_usuario': email_ps_usuario, 'senha_ps_usuario': senha_ps_usuario, 'funcao_exe': 'form_cadastra_cliente()', 'g-recaptcha-response': g_recaptcha_response },
        })
            .done(function (msg) {
                alert(msg);
                $("#myModal2").modal('hide');
                // login.form_login();
            })
            .fail(function () {
            })
            .always(function () {
            });
    }
 
    formEsqueciMinhaSenha() {
        this.tm.tmstop();
        var template;
        jQuery.ajaxSetup({ async: false });
        jQuery.get('template/esqueciSenha.html', function (data) {
            template = data;
        }, 'html');
        var tn = "<div id=\"form_login\"></div>";
        moda3("ESQUECI MINHA SENHA", tn);
        
        $.tmpl(template, {}).appendTo("#form_login");
    }
    resetPass(){
        var url_in = this.en;
        var usuario_ps_usuario = $("#nome").val();
        var email_ps_usuario = $("#email").val();
        if (email_ps_usuario == "") {
            alert("E-mail é necessário");
            return;
        }
        var g_recaptcha_response = $('#g-recaptcha-response').val();
        if (g_recaptcha_response == "") {
            // alert("Você é um robô?");
            // return;
        }
        $.ajax({
            type: "POST",
            url: url_in,
            dataType: "json",
            data: {'email_ps_usuario': email_ps_usuario, 'funcao_exe': 'resetPass()', 'g-recaptcha-response': g_recaptcha_response },
        })
            .done(function (msg) {
                alert(msg);
                $("#myModal2").modal('hide');
                this.form_login();
            })
            .fail(function () {
            })
            .always(function () {
            });
    }
    logout_u() {
        $.cookie(AUTEN.url_k + "l", null);
        window.location.replace("");
        $('#user_name').html("");
        $('#user_perfil').html("");
        $('body').removeClass('bg-light').addClass('bg-dark');
        $('#layoutAuthentication').removeClass('bg-dark');
    }
}
function valida_funcao(fun) {
    var cook = $.cookie(AUTEN.url_k + "l");
    var ret = new Array(false, false, false, false, false, false, false, false, false);
    var ende = new Ender;
    var en = ende.ender();
    var a = false;
    var sai = '';
    $.ajax({
        type: "GET",
        url: en,
        dataType: 'json',
        data: { 'cook': cook, 'fun': fun, 'funcao_exe': 'valida_funcao()' },
    })
        .done(function (msg) {

            if (msg.respo[0].validade != "N") {
                var tn = msg.respo[0].tk_ps_usuario;
                set_reload_cook(AUTEN.url_k,tn);
                sai = msg.respo[0].email_ps_usuario;
                ret[0] = msg.respo[0].valid.ver_ps_seg_perfil;
                ret[1] = msg.respo[0].valid.insert_ps_seg_perfil;
                ret[2] = msg.respo[0].valid.select_ps_seg_perfil;
                ret[3] = msg.respo[0].valid.update_ps_seg_perfil;
                ret[4] = msg.respo[0].valid.delete_ps_seg_perfil;
                ret[5] = msg.respo[0].valid.exportar_ps_seg_perfil;
                ret[6] = tn;
                ret[7] = msg.respo[0].validade;
                ret[8] = msg.respo[0].email_ps_usuario;
                a = true;
            } else {
                ret[6] = "";
                ret[7] = msg.respo[0].validade;
                a = true;
            }
        })
        .fail(function () {
            alert("error");
        })
        .always(function () {
        });
    return ret;
}