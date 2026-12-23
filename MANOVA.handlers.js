/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// MANOVA on all dependent variables, then univariate statistics per dependent variable, then clean-up
const flag = v => v ? 'TRUE' : 'FALSE'
// The variable as the template's own r entry renders it ("" when nothing is selected)
const one = v => [v === undefined || v === '' ? '' : String(v)]

export async function onBeforeExecution({values, render}) {
    const vars = {
        levenesTest: flag(values.levenesTest),
        modelname: values.modelname,
        testStatistic: values.testStatistic,
        combon: values.combon,
        blockVar: values.blockVar.join(' + '),
        tvarbox2: one(values.tvarbox2[0]),
        adjust: values.adjust,
        posthocs: flag(values.chk3),
        emm: flag(values.emm),
        plotMeansCI: flag(values.plotMeansCI),
        displayBoxMDetails: flag(values.displayBoxMDetails),
    }
    const runs = []
    if (values.tvarbox1.length === 1) {
        vars.tvarbox1 = one(values.tvarbox1[0])
        runs.push({template: 'snippet1', vars: {...vars}})
    } else {
        vars.tvarbox1 = values.tvarbox1
        runs.push({template: 'snippet1', vars: {...vars}})
        for (const v of values.tvarbox1) {
            vars.tvarbox1 = one(v)
            // a variable with nothing to show adds no command
            if (render('snippet2', vars).trim().length) runs.push({template: 'snippet2', vars: {...vars}})
        }
    }
    runs.push({template: 'snippet3', vars: {...vars}})
    return runs
}
