$(function() {
    function updateVisibility() {
        var selected = $('select[name="type_val"]').val();
        // Hide all inputs except the select itself
        $("input:not([name='type_val'])").each(function() {
            var name = $(this).attr('name');
            if (name && name.includes(selected)) {
                $(this).closest("p").show();
            } else {
                $(this).closest("p").hide();
            }
        });
    }

    $('select[name="type_val"]').on('change', updateVisibility);
    // Initial run
    updateVisibility();
});