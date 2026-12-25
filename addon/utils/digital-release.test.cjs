// SPDX-License-Identifier: AGPL-3.0-or-later WITH AdditionRef-AIOMetadata-FSL-linking
// Copyright (C) 2021-2026 cedya77 and AIOMetadata contributors, see NOTICE
const assert = require('node:assert/strict');
const { summarizeTmdbReleaseDates, stripReleaseAvailabilityForResponse } = require('../../dist/server/utils/releaseAvailability.js');
const summary = (...pairs) => summarizeTmdbReleaseDates({results:pairs.map(([type,release_date])=>({release_dates:[{type,release_date}]}))});
assert.equal(summary([5,'2026-01-01'],[6,'2026-01-02']).earliestDigitalReleaseDate,null);
const dates = summary([5,'2026-01-01'],[4,'2026-06-02'],[4,'2026-06-01']);
assert.equal(dates.earliestDigitalReleaseDate,'2026-06-01T00:00:00.000Z');
assert.equal(dates.earliestHomeReleaseDate,'2026-01-01T00:00:00.000Z');
assert.deepEqual(stripReleaseAvailabilityForResponse({meta:{_releaseAvailability:dates}}),{meta:{}});
