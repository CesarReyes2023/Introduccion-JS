let dia = 6;

let nombreDia;

switch (dia) {
    case 1:
        nombreDia = 'Lunes';
        break;
    case 2:
        nombreDia = 'Martes';
        break;
    case 3:
        nombreDia = 'Miércoles';
        break;
    case 4:
        nombreDia = 'Jueves';
        break;
    case 5:
        nombreDia = 'Viernes';
        break;
    case 6:
        nombreDia = 'Sábado';
        break;
    case 7:
        nombreDia = 'Domingo';
        break;
        default:
        nombreDia = 'Día inválido';
}

console.log(nombreDia); // Salida: Sábado [13,5]
document.writeln(nombreDia);