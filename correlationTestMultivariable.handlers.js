/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// The web plot needs more than two variables: with two, turn it off and say why
export async function onBeforeExecution({values, selected}) {
    const twoVariables = values.tvarbox1.length === 2
    const vars = {...selected, displayErrorMessage: false}
    if (twoVariables && vars.plotweb === 'TRUE') Object.assign(vars, {plotweb: 'FALSE', displayErrorMessage: true})
    return {vars}
}
