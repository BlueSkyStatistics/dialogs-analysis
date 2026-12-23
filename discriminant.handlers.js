/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// The model on all variables, univariate statistics per variable, then clean-up, as one command
const flag = v => v ? 'TRUE' : 'FALSE'
const one = v => [v === undefined || v === '' ? '' : String(v)]

export async function onBeforeExecution({values, render, utils}) {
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
    if (values.tvarbox1.length === 1) {
        // one variable: the model, then the clean-up on its own
        vars.tvarbox1 = one(values.tvarbox1[0])
        return [{code: render('snippet1', vars)}, {code: render('snippet3', vars)}]
    }
    vars.tvarbox1 = values.tvarbox1
    let code = utils.removenewline(render('snippet1', vars))
    for (const v of values.tvarbox1) {
        vars.tvarbox1 = one(v)
        code += utils.removenewline(render('snippet2', vars))
    }
    code += render('snippet3', vars)
    return {code}
}
