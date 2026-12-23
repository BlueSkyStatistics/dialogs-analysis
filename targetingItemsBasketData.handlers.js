/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// An empty item list (c('')) means: leave that appearance out
export async function onBeforeExecution({selected}) {
    const keep = v => v.includes("c('')") ? '' : v
    return {vars: {...selected, lhsstr: keep(selected.lhs), rhsstr: keep(selected.rhs), bothstr: keep(selected.both), nonestr: keep(selected.none)}}
}
