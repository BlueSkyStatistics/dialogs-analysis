/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// Without a subject ID the analysis adds a row ID column of its own
export async function onBeforeExecution({selected}) {
    const vars = {...selected, no_subjectID: 'FALSE'}
    if (vars.subjectID == '') {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        let suffix = ''
        for (let i = 0; i < 2; i++) suffix += characters.charAt(Math.floor(Math.random() * characters.length))
        Object.assign(vars, {subjectID: `BSky_Inserted_Row_ID_${suffix}`, no_subjectID: 'TRUE'})
    }
    return {vars}
}
