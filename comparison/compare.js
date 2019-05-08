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
html.push('== Summary');
html.push('');
html.push('image:assets/logo-hakuneko.png[HakuNeko] HakuNeko::');
html.push('[%hardbreaks]');
html.push(`Overall: **${result.filter(entry => entry.hakuneko).length}**`);
html.push(`Exclusive: **${result.filter(entry => !entry.fmd).length}** (not supported in FMD)`);
html.push('');
html.push('image:assets/logo-fmd.png[FMD] FMD::');
html.push('[%hardbreaks]');
html.push(`Overall: **${ result.filter(entry => entry.fmd).length}**`);
html.push(`Exclusive: **${result.filter(entry => !entry.hakuneko).length}** (not supported in HakuNeko)`);
html.push('');
html.push('== Details');
html.push('');
html.push('[cols="1,1,1", options="header"]');
html.push('|===');
html.push('| Website | HakuNeko | FMD');
html.push('');
html = html.concat(result.map(entry => {
    let alt = new URL(entry.website).hostname;
    let label = encodeURIComponent(alt);
    let slug = entry.website.replace('://', '/');
    let shield = `https://img.shields.io/website/${slug}.svg?down_message=%E2%9A%A0&up_message=%E2%9C%93&label=${label}&maxAge=43200`;
    let row = '';
    row += `| image:${shield}[${alt}, link="${entry.website}"]`;
    row += ` | ${entry.hakuneko}`;
    //row += ` | ${entry.hakuneko || '—'}`;
    row += ` | ${entry.fmd}`;
    //row += ` | ${entry.fmd || '—'}`;
    row += '\n';
    return row;
}));
html.push('|===');

fs.writeFileSync('../Comparison.asciidoc', html.join('\n'));