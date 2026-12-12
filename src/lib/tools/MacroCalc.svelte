<script>

    const nOptions = [
        { value: 1.2, label: 'f/1.2'},
        { value: 1.7, label: 'f/1.7'},
        { value: 2, label: 'f/2'},
        { value: 2.4, label: 'f/2.4'},
        { value: 2.8, label: 'f/2.8'},
        { value: 3.3, label: 'f/3.3'},
        { value: 4, label: 'f/4'},
        { value: 4.8, label: 'f/4.8'},
        { value: 5.6, label: 'f/5.6'},
        { value: 6.7, label: 'f/6.7'},
        { value: 8, label: 'f/8'},
        { value: 9.5, label: 'f/9.5'},
        { value: 11, label: 'f/11'},
        { value: 16, label: 'f/16'},
    ];

    const cOptions = [
        { value: 0.015, label: '0.015 (MFT)' },
        { value: 0.018, label: '0.018 (APS-C)' },
        { value: 0.029, label: '0.029 (FF)' },
        { value: 0.033, label: '0.033 (GFX)' },
    ];

    const mOptions = [...Array(39).keys()].map(i => 0.5 + i * 0.25);

    let N = $state(4);
    let C = $state(0.033);
    let M = $state(5);
    let O = $state(0.2);

    // DOF ≈ 2NC(1 + M)/M²
    // step = (1 - overlap) * DOF

    let DOF = $derived(( 2 * N * C * ( 1 + M ) / ( M * M ) ).toFixed(3));
    let step = $derived(( ( 1 - O ) * DOF ).toFixed(3));
    let effectiveN = $derived(( N * ( 1 + M )).toFixed(1));

</script>


<div class="flex flex-col gap-4">

    <div class=" flex flex-col md:flex-row gap-4">

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Sensor CoC:</span>
            <select
                class="text-slime text-sm border border-slime rounded-md p-1 w-34"
                bind:value={C}
            >
                {#each cOptions as o}
                    <option
                        value={o.value}
                    >
                        {o.label}
                    </option>
                {/each}
            </select>
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Lens f/#:</span>
            <select
                class="text-slime text-sm border border-slime rounded-md p-1 w-18"
                bind:value={N}
            >
                {#each nOptions as o}
                    <option
                        value={o.value}
                    >
                        {o.label}
                    </option>
                {/each}
            </select>
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Magnification:</span>
            <select
                class="text-slime text-sm border border-slime rounded-md p-1 w-16"
                bind:value={M}
            >
                {#each mOptions as o}
                    <option
                        value={o}
                    >
                        {o}
                    </option>
                {/each}
            </select>
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Overlap:</span>
            <input
                class="text-slime text-sm border border-slime rounded-md p-1 w-16"
                type='number'
                min="0"
                max="0.95"
                step="0.05"
                bind:value={O}
            />
        </div>

    </div>

    <div class=" flex flex-col md:flex-row gap-4">

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Step:</span>
            <span
                class="text-slime text-sm bg-white/15 rounded-xs p-1 w-19"
            >
                {step} mm
            </span>
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">DoF:</span>
            <span
                class="text-slime text-sm bg-white/15 rounded-xs p-1 w-19"
            >
                {DOF} mm
            </span>
        </div>

        <div class="flex flex-row items-center gap-2">
            <span class="text-xs text-slime">Effective f/#:</span>
            <span
                class="text-slime text-sm bg-white/15 rounded-xs p-1 w-19"
            >
                f/{effectiveN}
            </span>
        </div>

    </div>

</div>
