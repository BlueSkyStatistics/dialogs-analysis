/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// One-way ANOVA (one factor) in a single command; two-way ANOVA as a sequence of commands: summaries, contrasts,
// the model, marginal means, Levene's test, post-hocs, compact comparisons, plots, then diagnostics and effect sizes.
const one = v => [v === undefined || v === '' ? '' : String(v)]

export async function onBeforeExecution({values, selected, render, utils}) {
    const tidy = (template, vars) => utils.removenewline(render(template, vars))
    const vars = {
        target: one(values.target[0]),
        // the TRUE/FALSE checkboxes and the option lists, as the template gets them
        EMMChk: selected.EMMChk, posthocChk: selected.posthocChk, levene: selected.levene, type: selected.type,
        combon: selected.combon, effectsizes: selected.effectsizes, adjust: selected.adjust, alpha: selected.alpha,
        modelname: values.modelname, confInterval: selected.confInterval, compactly: selected.compactly,
        diag: selected.diag, plot2: selected.plot2, plot1: selected.plot1, Interaction: selected.Interaction,
        // saved statistics: plain checkboxes, true or false
        residuals: values.residuals, stuResiduals: values.stuResiduals, fittedVals: values.fittedVals,
        prefixForSavedStatistics: values.prefixForSavedStatistics,
    }
    const dest = values.dest
    const runs = []
    const push = code => runs.push({code, vars: {...vars}})
    if (dest.length === 1) {
        vars.dest = one(dest[0])
        push(render('snippet1', vars))
    } else {
        vars.commaSepDest = dest
        let header = render('snippet3', vars) + '\n' + '\n#Generating summaries'
        for (const v of dest) {
            vars.dest = one(v)
            push(header + tidy('snippet4', vars))
            header = ''
        }
        vars.dest = dest[0]
        push(render('snippet5', vars))
        const list = dest.toString()
        vars.dependentVars = list.replace(',', vars.Interaction === 'FALSE' ? '*' : '+')
        vars.stringInteractionPlots = list.replace(',', '~')
        header = '\n#Setting contrasts\n#There is no output associated with this code\n'
        for (const v of dest) {
            vars.dest = one(v)
            push(header + tidy('snippet6', vars))
            header = ''
        }
        push('\n\n#Creating the model' + tidy('snippet7', vars))
        // a section's header goes on its first command
        const perFactor = (template, firstHeader, counter = true) => {
            let h = firstHeader
            dest.forEach((v, i) => {
                vars.dest = one(v)
                if (counter) vars.counter = i + 1
                push(h + tidy(template, vars) + '\n')
                h = ''
            })
        }
        perFactor('snippet8', '\n\n#Creating the model\n\n#Displaying estimated marginal means\nresEmmeans = list()')
        if (vars.Interaction === 'FALSE') {
            vars.counter = 3
            push('\n#Displaying conditional means' + tidy('snippet81', vars) + '\n')
        }
        if (vars.levene === 'TRUE') perFactor('snippet9', "\n\n#Levenes test", false)
        perFactor('snippet10', '\n\n#Post-hoc tests\nresContrasts = list()')
        if (vars.Interaction === 'FALSE') {
            vars.firstFactor = dest[0]
            vars.secondFactor = dest[1]
            push(tidy('newsnippet101', vars) + '\n')
        }
        if (vars.compactly === 'TRUE') {
            perFactor('snippet11', '\n\n#Comparing means compactly\nresultsContrasts = list()')
            if (vars.Interaction === 'FALSE') {
                vars.counter = 3
                push('\n\n#Comparing means compactly with the interaction' + tidy('snippet111', vars) + '\n')
            }
        }
        if (vars.plot1 === 'TRUE') perFactor('snippet12', '\n\n#Plot all comparisons')
        if (vars.plot2 === 'TRUE') push('\n\n#Interaction plots' + tidy('snippet13', vars) + '\n')
    }
    push('\n\n#Diagnostic plots and Effect sizes' + tidy('snippet14', vars) + '\n')
    return runs
}
