import {photoFile} from './streetPhotos.js'
// Photo keys also identify the unmodified local JPEGs and portable data URIs.
const tx='Txllxt TxllxT',matthew='Matthew Axiak'
export const photos=[
  ['bridge','City Gate, Valletta 002',matthew,'3 September 2019','Looking along the bridge towards Republic Street'],
  ['parliament','Malta’s Parliament building in Valletta','Joe Ambrogio','28 March 2020','Limestone screens above the Parliament entrance'],
  ['teatru','Malta - Valletta - Republic Street - Royal Opera House Site (Ruins since 1942)',tx,'6 October 2017','Two flights of steps meet at the corner of the theatre'],
  ['opera4','Malta - Valletta - Republic Street - View into Ordnance Street along Royal Opera House Site',tx,'6 October 2017','Looking uphill beside the opera house'],
  ['castille','Auberge de Castille, Valletta 001',matthew,'14 August 2019','The main entrance across the fountain in Castille Square'],
  ['barrakka-gallery','Malta - Valletta - Upper Barrakka Gardens 25 Terraced Arches 1661',tx,'8 October 2017','The garden path and the inner arcade'],
  ['barrakka-battery-15','Malta - Valletta - Upper Barrakka Gardens 15 Terraced Arches 1661 - Saluting Battery',tx,'8 October 2017','Fort St Angelo beyond the gun line, before the terrace was repaved in 2020'],
  ['republic','Malta - Valletta - Republic Street - Parliament House 2015 by Renzo Piano',tx,'6 October 2017','Worn paving and the eastern wing of Parliament House']
].map(([key,title,author,date,caption])=>({
  key,title,author,date,caption,url:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(title.replaceAll(' ','_'))+'.jpg'
}))
export const photoLicense='https://creativecommons.org/licenses/by-sa/4.0/'
export function photoNote(id,p=photos[id]){
  const src=globalThis.vallettaAssets?.[p.key]??('./'+photoFile(p.key))
  return '<figure class="onSite"><div class="photoWindow"><img alt="'+p.caption+'" src="'+src+'"><button type="button" aria-pressed="false" hidden>Zoom in</button></div><figcaption>'+p.caption+
    '<div class="credits"><a href="'+p.url+'" target="_blank" rel="noopener">'+p.author+'</a> · '+p.date+
    ' · <a href="'+(p.rights??photoLicense)+'" target="_blank" rel="noopener">'+(p.license??'CC BY-SA 4.0')+'</a></div></figcaption></figure>'
}
