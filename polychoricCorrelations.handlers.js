/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// One analysis per target variable, all in one command
export async function onBeforeExecution({values, selected, render, utils}) {
    const code = values.Target.map(Target => utils.removenewline(render('main', {...selected, Target})) + '\n').join('')
    return {code}
}
