<?php

function bersih($data){
    return htmlspecialchars(trim($data));
}
function cek_post($key){
    return isset($_POST[$key]) ? $_POST[$key] : null;
}
?>
