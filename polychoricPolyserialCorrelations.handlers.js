/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// One analysis per target variable
export async function onBeforeExecution({values, selected}) {
    return values.Target.map(Target => ({vars: {...selected, Target}}))
}
