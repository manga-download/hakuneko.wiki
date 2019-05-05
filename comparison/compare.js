const fs = require( 'fs' );

const fmd = require( './fmd-list.json' );
const hakuneko = require( './hakuneko-list.json' );

let websitesFMD = fmd.map(entry => entry.website);
let websitesHakuNeko = hakuneko.map(entry => entry.website);
let websites = [...new Set(websitesFMD.concat(websitesHakuNeko))];

let result = websites.map(uri => {
    return {
        website: uri,
        fmd: fmd.filter(entry => entry.website === uri).map(entry => entry.label).sort().join(', '),
        hakuneko: hakuneko.filter(entry => entry.website === uri).map(entry => entry.label).sort().join(', ')
    };
});

result.sort((a, b) => {
    a = new URL(a.website).hostname.replace('www.', '').toLowerCase();
    b = new URL(b.website).hostname.replace('www.', '').toLowerCase();
    return a < b ? -1 : 1;
});

let html = ['= Website Support (Comparison)'];
html.push('');
html.push('Generated: ' + (new Date()).toISOString());
html.push('');
html.push('[cols="1,1,1", options="header"]');
html.push('|===');
html.push('| Website | HakuNeko | FMD');
html.push('');
html = html.concat(result.map(entry => {
    let row = '';
    row += `| link:${entry.website}[${new URL(entry.website).hostname}]`;
    row += ` | ${entry.hakuneko || '☐'}`;
    row += ` | ${entry.fmd || '✗'}`;
    row += '\n';
    return row;
}));
html.push('|===');

fs.writeFileSync('../Comparison.asciidoc', html.join('\n'));