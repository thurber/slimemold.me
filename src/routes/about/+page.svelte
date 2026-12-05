<script>

    import { fade } from "svelte/transition";

    import Flipper from "$lib/Flipper.svelte";
    import Contact from "$lib/Contact.svelte";

    import meSlime from "$lib/img/cyberslime-tbterracotta.jpg";
    import me from "$lib/img/tbterracotta.jpg";

    let terracottaSwapped = $state(true);

</script>

<div
    class=""
>

    <div class="flex flex-col-reverse md:flex-row">
        <Flipper class="h-72 md:w-96 md:h-auto relative">
            <button
                class="w-full h-full flex flex-col items-center py-1 px-4 gap-4 cursor-pointer"
                onclick={() => terracottaSwapped=!terracottaSwapped}
            >
                <div class="w-full h-full relative">
                    {#key terracottaSwapped}
                        <img
                            transition:fade
                            alt='me'
                            src={terracottaSwapped ? me : meSlime}
                            class="absolute w-full h-full object-contain object-top"
                        />
                    {/key}
                </div>
            </button>
        </Flipper>
        <p
            class="
                w-72 md:w-96 object-cover text-slime text-xs md:text-sm px-2 pb-4 text-justify self-center
            "
        >
            Hi, I'm travis, a macro & wildlife photographer based in Seattle, Washington.
            <br/><br/>
            In the quiet world of small creatures, a complex and often unnoticed beauty thrives.
            My work seeks to reveal this delicate and intricate life, magnifying the vibrant ecosystems of our world.
            I invite viewers to step into the microscope and witness the whimsical proboscis of a butterfly, the iridescent sheen of a dragonfly, or the solemn gaze of a crow.
            <br/><br/>
            In a time when biodiversity is dwindling at an alarming rate, I aim to create more than just portraits.
            These images are meant to provoke reflection; a meditative pause in our chaotic world where the beauty of life is slipping away unnoticed.
            My photographs act as elegies for what we stand to lose if we do not act.
        </p>
    </div>

    <div class="text-xs md:text-sm flex flex-col items-center text-start text-slime mt-12 md:mt-6">
        <p class="text-sm text-slime px-2 mb-2 border-y py-1">
            Gallery Appearances
        </p>
        <p class="mt-2">
            Current:
        </p>
        <ul class="list-disc">
            <li class="my-2">
                <a
                    href="https://graphiteartscenter.org/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Graphite</a> OUI - <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#brooks_vashti_sphinx_moth_20260612"
                >
                    vashti
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#tiger_scalycap_20261012"
                >
                    scalycap
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#cougar_damselfly_20240816"
                >
                    damselfly
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#rocky_ford_garita_skipperling_20260602"
                >
                    garita
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#schmidt_stemonitopsis_20260502"
                >
                    stemonitopsis
                </a>
            </li>
            <li class="my-2">
                <a
                    href="https://www.galleryb612.com/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Gallery B612</a> <a
                    href="https://www.galleryb612.com/exhibitions-1/small-works%3A-8-x8"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Eight x Eight</a> - <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#pratt_honeycomb_coral_slime_20260526"
                >
                    honeycomb
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#pratt_common_coral_slime_20260526"
                >
                    coral
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#seward_hemitrichia_bouquet_20260110"
                >
                    bouquet
                </a>, <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#arizona_white_pocket_star_trails_20260318"
                >
                    trails
                </a>
            </li>
        </ul>
        <p class="mt-4">
            Upcoming:
        </p>
        <ul class="list-disc">
            <li class="my-2">
                <a
                    href="https://www.cvgshow.com/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >CVG Show</a> - <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#brooks_vashti_sphinx_moth_20260612"
                >
                    vashti sphinx moth
                </a>
            </li>
        </ul>
        <p class="mt-4">
            Past:
        </p>
        <ul class="list-disc">
            <li class="my-2">
                <a
                    href="https://peninsulaartleague.org/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >PAL</a> <a
                    href="https://peninsulaartleague.org/national-fine-art-show/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >National Fine Art Show
                </a> - <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#nisqually_yellowlegs_ripples"
                >
                    yellowleg ripples
                </a>
            </li>
            <li class="my-2">
                <a
                    href="https://boxxgallery.com/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Boxx Gallery</a> <a
                    href="https://www.yakimaherald.com/explore_yakima/arts_and_entertainment/boxx-gallery-celebrates-10-years-of-images-of-the-shrub-steppe/article_e28c1e3d-e28f-4f4a-9816-7e441ecb99b6.html"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Images of the Shrubsteppe
                </a> - <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#rocky_ford_cascadia_blue_20260602"
                >
                    cascadia blue
                </a>
            </li>
            <li class="my-2">
                <a
                    href="https://www.galleryb612.com/"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Gallery B612</a> <a
                    href="https://www.galleryb612.com/exhibitions-1/small-works-exhibition"
                    rel="noreferrer"
                    target="_blank"
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                >Small Works</a> - <a
                    class="cursor-pointer hover:text-emerald-500 underline underline-offset-4"
                    href="#seward_crow_profile"
                >
                    crow eye reflecting tahoma
                </a>
            </li>
        </ul>
    </div>

    <Contact />

</div>
