// Price in cents to R$ text, without ,00 (as the store shows it).
function brl(cents) {
    var parts = (cents / 100).toFixed(2).split('.');
    var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return 'R$' + whole + (parts[1] === '00' ? '' : ',' + parts[1]);
}
