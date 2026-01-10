$(document).ready(function () {
    try {
        $(function () {
            $(".sortable-posts").sortable({
                placeholder: 'drop-placeholder',
                stop: function () {
                    $.map($(this).find('li'), function (el) {
                        var id = el.id;
                        var sorting = $(el).index();
                        $.ajax({
                            url: '../../sortImgs',
                            type: 'GET',
                            data: {
                                id: id,
                                sorting: sorting
                            },
                        });
                    });
                }
            });
        });
    } catch (e) {
    }
});