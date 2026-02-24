function moyenneECUE(exam, td, tp) {
    if (tp === null) {
        return exam * 0.6 + td * 0.4;
    } else {
        return exam * 0.5 + td * 0.2 + tp * 0.3;
    }
}

function calculerUE(ecues, output) {
    let total = 0, coefTotal = 0;

    ecues.forEach(e => {
        let exam = parseFloat(document.getElementById(e.exam).value);
        let td = e.td ? parseFloat(document.getElementById(e.td).value) : 0;
        let tp = e.tp ? parseFloat(document.getElementById(e.tp).value) : null;

        if (!isNaN(exam)) {
            let moy = moyenneECUE(exam, td, tp);
            document.getElementById(e.res).innerText = moy.toFixed(2);
            total += moy * e.coef;
            coefTotal += e.coef;
        }
    });

    let moyUE = total / coefTotal;
    document.getElementById(output).innerText = moyUE.toFixed(2);
    return moyUE;
}

function calculer() {
    let ue311 = calculerUE([
        {exam:"e1", td:"td1", tp:null, coef:2, res:"m1"},
        {exam:"e2", td:"td2", tp:"tp2", coef:3.5, res:"m2"},
        {exam:"e3", td:"td3", tp:null, coef:2, res:"m3"}
    ], "ue311");

    let ue312 = calculerUE([
        {exam:"e4", td:"td4", tp:null, coef:2, res:"m4"},
        {exam:"e5", td:"td5", tp:null, coef:2, res:"m5"}
    ], "ue312");

    let ue313 = calculerUE([
        {exam:"e6", td:"td6", tp:"tp6", coef:4, res:"m6"},
        {exam:"e7", td:"td7", tp:"tp7", coef:3, res:"m7"}
    ], "ue313");

    let ue314 = calculerUE([
        {exam:"e8", td:"td8", tp:"tp8", coef:4, res:"m8"},
        {exam:"e9", td:"td9", tp:"tp9", coef:2, res:"m9"},
        {exam:"e10", td:null, tp:"tp10", coef:1, res:"m10"}
    ], "ue314");

    let ue315 = calculerUE([
        {exam:"e11", td:"td11", tp:null, coef:1.5, res:"m11"},
        {exam:"e12", td:"td12", tp:null, coef:1.5, res:"m12"},
        {exam:"e13", td:"td13", tp:null, coef:1.5, res:"m13"}
    ], "ue315");

    let semestre = (ue311*7.5 + ue312*4 + ue313*7 + ue314*7 + ue315*4.5) / 30;
    document.getElementById("semestre").innerText = semestre.toFixed(2);
}