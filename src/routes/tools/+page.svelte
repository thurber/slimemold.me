<script>
    import MacroCalc from "#lib/tools/MacroCalc.svelte";
    import TideChart from "#lib/tools/TideChart.svelte";
</script>

<div class="flex flex-col text-center md:text-start w-xs sm:w-md md:w-3xl lg:w-5xl xl:w-7xl gap-4">

    <p class="text-slime text-base font-bold">
        Macro Focus Stacking Step Calculator
    </p>

    <MacroCalc />

    <p class="text-slime text-base mt-8 font-bold">
        Tide Predictions with Sun and Moon Times
        <br/>
        <span class="text-xs font-normal">Data from NOAA & SunriseSunset.io</span>
    </p>

    <TideChart />

</div>