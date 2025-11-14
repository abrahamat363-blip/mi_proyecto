<?php
$project_name = "Empty Platform"; // Nombre del proyecto/app
$usersFile = "data/users.json";

if(file_exists(($usersFile)))
{
  $users = json_decode(file_get_contents($usersFile),true);
}
else
    {
        $users
    }
    if($_SERVER["REQUEST_METHOD"] === "POST" )
        {
            $nombre = $_POST["nombre"];
            $correo = $_POST["correo"];
            $color = $_POST["color"];
            $password = $_POST["password"];

            $users[] 
            [
                "nombre" => $nombre,
                "correo" => $correo,
                "color" => $color
            ];
            echo $nombre , $correo , $color , $password;
        }    
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Empty Platform</title>
</head>
<body>
    <h1>Welcome to the <?=$project_name;?></h1>

    <form action="index.php" method="post">
        <h1>Registra un usuario</h1>

        <label for="nombre">Nombre:</label>
        <input type="text" name="nombre" required>

        <br>

        <label for="correo">Correo:</label>
        <input type="email" name="correo" required>

        <br>

        <label for="password">Contraseña:</label>
        <input type="password" name="password" required>

        <br>

        <label for="color">Color:</label>
        <input type="color" name="color" required>

        <br>

        <label for="foto">imagen:</label>
        <input type="file" name="image" required>

        <br>

        <input type="submit" value="Registrar">
    </form>

    <!---MOSTRAR USUARIOS REGISTRADOS-->
    <table>
        <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Color</th>
        </tr>
        <?php foreach($users as $user):?>
        <tr>
            <td><?php echo $user["nombre"];?></td>
            <td><?php echo $user["correo"];?></td>
            <td>
                <div style="width:16px;
                height: 16px;
                border: 1 px solid
                <?php echo $user["color"];?>;"></div>
        </tr>
        <?php endforeach;?>
    </table>   
</body>
</html>
