const fs = require( 'fs' );

const fmd = require( './fmd-list.json' );
const hakuneko = require( './hakuneko-list.json' );

function host(entry) {
    return new URL(entry.website).hostname.replace('www.', '').toLowerCase();
}

let result = fmd.map(fmdEntry => {
    let suggestions = hakuneko.filter(entry => host(entry) === host(fmdEntry))
    .map(entry => entry.id).sort();
    return {
        website: fmdEntry.website,
        fmd: fmdEntry.id,
        hakuneko: suggestions,
        match: suggestions.length === 1 && suggestions[0] === fmdEntry.id
    };
})
.filter(entry => !entry.match)
.sort((a, b) => {
    return host(a) < host(b) ? -1 : 1;
});

fs.writeFileSync('map.json', JSON.stringify(result, null, 2));