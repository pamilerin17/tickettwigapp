<script src="https://cdn.tailwindcss.com"></script>

<?php
require_once __DIR__ . '/../vendor/autoload.php';

$loader = new \Twig\Loader\FilesystemLoader(__DIR__ . '/../templates');
$twig = new \Twig\Environment($loader);

$path = $_GET['page'] ?? 'landing';
$allowed = ['landing','auth','dashboard','tickets'];
if (!in_array($path, $allowed)) $path = 'landing';

echo $twig->render($path . '.twig', ['page'=>$path]);
