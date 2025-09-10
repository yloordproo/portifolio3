<?php
$dbHost = '127.0.0.1'; // ou 'localhost'
$dbUsername = 'root';
$dbPassword = 'Camisa12#'; // normalmente vazio no XAMPP
$dbName = 'orcamento'; // confirme se é esse mesmo
$dbPort = 3307; // troque para 3307 se for sua porta correta

// Criando a conexão
$conexao = new mysqli($dbHost, $dbUsername, $dbPassword, $dbName, $dbPort);

// Verificando erro na conexão
//if ($conexao->connect_errno) {
  //  die("Erro na conexão: " . $conexao->connect_error);
//} else {
    //echo "Conexão realizada com sucesso!";
//}


// ---------------- Segurança extra ---------------- //

// Define fuso horário (bom para logs e compatibilidade)
date_default_timezone_set('Europe/Lisbon');

// Não mostrar erros na tela em produção
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/php-error.log'); // cria log no mesmo diretório

// Inicia sessão de forma segura (caso precise de login/admin)
if (session_status() === PHP_SESSION_NONE) {
    session_start([
        'cookie_httponly' => true,              // protege contra roubo de cookie via JS
        'cookie_secure'   => isset($_SERVER['HTTPS']), // só envia cookie em HTTPS
        'use_strict_mode' => true,
        'cookie_samesite' => 'Strict',          // protege contra CSRF básico
    ]);
}
?>


