/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// N-way ANOVA from a model formula: summaries per factor, contrasts, the model, marginal means, post-hocs, simple
// effects per interaction, Levene's test, plots, compact comparisons, then effect sizes and diagnostics. Which terms
// are factors comes from the dataset's variables (their measure).
const one = v => [v === undefined || v === '' ? '' : String(v)]

export async function onBeforeExecution({values, selected, dataset, render, utils}) {
    const tidy = (template, vars) => utils.removenewline(render(template, vars))
    const vars = {
        target: one(values.target[0]),
        horizontalAxis: one(values.horizontalAxis[0]),
        separatePlots: one(values.separatePlots[0]),
        separateLines: one(values.separateLines[0]),
        levene: selected.levene, type: selected.type, combon: selected.combon, effectsizes: selected.effectsizes,
        adjust: selected.adjust, alpha: selected.alpha, confInterval: selected.confInterval,
        compactly: selected.compactly, diag: selected.diag, plot1: selected.plot1,
        modelname: values.modelname,
        residuals: values.residuals, stuResiduals: values.stuResiduals, fittedVals: values.fittedVals,
        prefixForSavedStatistics: values.prefixForSavedStatistics,
        dependentVars: values.formula,
    }
    const interactions = Object.keys(utils.interactionTerms(vars.dependentVars))
    const factors = Object.keys(utils.fixedEffectsAndCovariates(vars.dependentVars, dataset.variables).fixedEffects)
    const runs = []
    const push = code => runs.push({code, vars: {...vars}})

    let header = render('snippet3', vars) + '\n' + '\n#Generating summaries'
    factors.forEach((dest, i) => {
        Object.assign(vars, {dest, counter: i + 1})
        push(header + tidy('snippet4', vars))
        header = ''
    })
    if (factors.length > 1) {
        vars.dest = factors[0]
        for (const interaction of interactions) {
            vars.dest = interaction.substring(0, interaction.indexOf(':'))
            vars.commaSepDest = interaction.replaceAll(':', ',')
            push(render('snippet5', vars))
        }
    }
    header = '\n#Setting contrasts'
    for (const dest of factors) {
        vars.dest = dest
        push(header + tidy('snippet6', vars))
        header = ''
    }
    push('\n\n#Creating the model' + tidy('snippet7', vars))

    let counter = 1
    header = '\n\n#Displaying estimated marginal means\nresEmmeans = list()'
    for (const dest of factors) {
        Object.assign(vars, {dest, counter: counter++})
        push(header + tidy('snippet8', vars))
        header = ''
    }
    for (const dest of interactions) {
        Object.assign(vars, {dest, counter: counter++})
        push(tidy('snippet8', vars))
    }
    counter = 1
    header = '\n\n#Post-hoc tests\nresContrasts = list()'
    for (const dest of factors) {
        Object.assign(vars, {dest, counter: counter++})
        push(header + tidy('snippet10', vars) + '\n')
        header = ''
    }
    for (const interaction of interactions) {
        const parts = interaction.split(/[:]/)
        if (parts.length === 2) {
            Object.assign(vars, {firstFactor: parts[0], secondFactor: parts[1]})
            push(tidy('newsnippet1012', vars))
        }
        if (parts.length === 3) {
            Object.assign(vars, {firstFactor: parts[0], secondFactor: parts[1], thirdFactor: parts[2]})
            push(tidy('newsnippet101', vars))
        }
    }
    if (vars.levene == 'TRUE') {
        header = '\n\n#Levenes test'
        for (const dest of factors) {
            vars.dest = dest
            push(header + tidy('snippet9', vars) + '\n')
            header = ''
        }
    }
    // interaction plot: needs a variable on the horizontal axis
    const set = v => v[0] !== ''
    if (set(vars.horizontalAxis) && set(vars.separateLines) && set(vars.separatePlots)) push(tidy('snippet15', vars))
    else if (set(vars.horizontalAxis) && set(vars.separateLines)) push(tidy('snippet16', vars))
    else if (set(vars.horizontalAxis) && set(vars.separatePlots)) push(tidy('snippet17', vars))
    else if (!set(vars.horizontalAxis) && (set(vars.separatePlots) || set(vars.separateLines))) {
        push('cat("ERROR: You need to specify a variable on the horizontal axis for the plot to display")\n')
    }
    if (vars.plot1 == 'TRUE') {
        counter = 1
        header = '\n\n#Plot all comparisons'
        for (const dest of factors) {
            Object.assign(vars, {dest, counter: counter++})
            push(header + tidy('snippet12', vars) + '\n')
            header = ''
        }
        for (const dest of interactions) {
            Object.assign(vars, {dest, counter: counter++})
            push(tidy('snippet12', vars))
        }
    }
    if (vars.compactly == 'TRUE') {
        counter = 1
        header = '\n\n#Comparing means compactly\nresultsContrasts = list()'
        for (const dest of factors) {
            Object.assign(vars, {dest, counter: counter++})
            push(header + tidy('snippet11', vars) + '\n')
            header = ''
        }
        // kept as the old dialog did: the interaction comparisons are rendered but an empty command is sent
        for (const dest of interactions) {
            Object.assign(vars, {dest, counter: counter++})
            push('')
        }
    }
    push('\n\n#Effect sizes and diagnostic plots' + tidy('snippet14', vars) + '\n')
    return runs
}
