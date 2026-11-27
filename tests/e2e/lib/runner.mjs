export class TestRunner {
  constructor({ tierFilter = null, nameFilter = null } = {}) {
    this.tests = [];
    this.tierFilter = tierFilter;
    this.nameFilter = nameFilter ? nameFilter.toLowerCase() : null;
  }

  test(tier, area, name, fn) {
    if (this.tierFilter && !this.tierFilter.has(tier)) {
      return;
    }
    if (
      this.nameFilter &&
      !`${tier} ${area} ${name}`.toLowerCase().includes(this.nameFilter)
    ) {
      return;
    }
    this.tests.push({ tier, area, name, fn });
  }

  async run(sharedContext) {
    const results = [];
    let currentTier = null;

    for (const item of this.tests) {
      if (item.tier !== currentTier) {
        currentTier = item.tier;
        console.log(`\n=== ${currentTier} ===`);
      }

      const start = Date.now();
      try {
        await item.fn(sharedContext);
        const durationMs = Date.now() - start;
        results.push({
          tier: item.tier,
          area: item.area,
          name: item.name,
          status: 'PASS',
          durationMs,
        });
        console.log(`  [PASS] (${item.area}) ${item.name} [${durationMs}ms]`);
      } catch (err) {
        const durationMs = Date.now() - start;
        const message = err instanceof Error ? err.message : String(err);
        results.push({
          tier: item.tier,
          area: item.area,
          name: item.name,
          status: 'FAIL',
          durationMs,
          error: message,
        });
        console.log(`  [FAIL] (${item.area}) ${item.name} [${durationMs}ms]`);
        console.log(`         -> ${message.replace(/\n/g, '\n            ')}`);
      }
    }

    const passed = results.filter((r) => r.status === 'PASS').length;
    const failed = results.filter((r) => r.status === 'FAIL').length;

    return {
      total: results.length,
      passed,
      failed,
      results,
    };
  }
}
