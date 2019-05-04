const fs = require( 'fs' );

const fmd = require( './fmd-list.json' );
const hakuneko = require( './hakuneko-list.json' );

let websitesFMD = fmd.map(entry => entry.website);
let websitesHakuNeko = hakuneko.map(entry => entry.website);
let websites = [...new Set(websitesFMD.concat(websitesHakuNeko))];

let result = websites.map(uri => {
    return {
        website: uri,
        fmd: (fmd.find(entry => entry.website === uri)|| {})['label'],
        hakuneko: (hakuneko.find(entry => entry.website === uri) || {})['label']
    };
});

result.sort((a, b) => {
    a = new URL(a.website).hostname.replace('www.', '').toLowerCase();
    b = new URL(b.website).hostname.replace('www.', '').toLowerCase();
    return a < b ? -1 : 1;
});

let html = '<table border="1"><tr><th>Website</th><th>FMD</th><th>HakuNeko</th></tr>';

html += result.map(entry => {
    let row = '<tr>';
    row += `<td><a href="${entry.website}" target="_blank">${new URL(entry.website).hostname}</a></td>`;
    row += `<td>${entry.fmd || '-'}</td>`;
    row += `<td>${entry.hakuneko || '-'}</td>`;
    row += '</tr>';
    return row;
}).join('\n');

html += '</table>';

fs.writeFileSync('./comparison.html', html);