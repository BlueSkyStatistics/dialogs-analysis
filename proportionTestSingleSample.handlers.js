/**
  * This file is protected by copyright (c) 2023-2025 by BlueSky Statistics, LLC.
  * All rights reserved. The copy, modification, or distribution of this file is not
  * allowed without the prior written permission from BlueSky Statistics, LLC.
 */

// The template loops over the variables
export async function onBeforeExecution({values, selected}) {
    return {vars: {...selected, tvarbox1: values.tvarbox1}}
}
