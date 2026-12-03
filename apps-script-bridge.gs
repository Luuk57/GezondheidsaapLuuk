// Plak deze functies in je bestaande Code.gs zodat de GitHub PWA met Google Sheets kan communiceren.
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action;
    const payload = body.payload || {};
    let result;

    if (action === 'getInitialData') {
      result = getInitialData();
    } else if (action === 'setDrooggewicht') {
      result = setDrooggewicht(payload.drooggewicht);
    } else if (action === 'setVochtlimiet') {
      result = setVochtlimiet(payload.vochtlimiet);
    } else if (action === 'voegMetingToe') {
      result = voegMetingToe(payload);
    } else if (action === 'werkMetingBij') {
      result = werkMetingBij(payload);
    } else if (action === 'verwijderMeting') {
      result = verwijderMeting(payload.rij);
    } else if (action === 'voegBloeddrukToe') {
      result = voegBloeddrukToe(payload);
    } else if (action === 'werkBloeddrukBij') {
      result = werkBloeddrukBij(payload);
    } else if (action === 'verwijderBloeddruk') {
      result = verwijderBloeddruk(payload.rij);
    } else if (action === 'voegVerslagToe') {
      result = voegVerslagToe(payload);
    } else if (action === 'werkVerslagBij') {
      result = werkVerslagBij(payload);
    } else if (action === 'verwijderVerslag') {
      result = verwijderVerslag(payload.rij);
    } else if (action === 'voegVerplegingNaamToe') {
      result = voegVerplegingNaamToe(payload.naam);
    } else if (action === 'verwijderVerplegingNaam') {
      result = verwijderVerplegingNaam(payload.naam);
    } else if (action === 'voegVochtintakeToe') {
      result = voegVochtintakeToe(payload);
    } else if (action === 'verwijderVochtintake') {
      result = verwijderVochtintake(payload.rij);
    } else {
      throw new Error('Onbekende actie: ' + action);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, data: result }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
