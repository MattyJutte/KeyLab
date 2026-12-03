<script lang="ts">
    import {SquareTextAlignMiddleCenter} from "@lucide/svelte"
    let name = "matty";
</script>

<header id="header">
    <div id="header-div-left"> 
        <SquareTextAlignMiddleCenter class="page-title-icon"/>
        <h1>Keylab</h1>
    </div>

    <div id="header-div-right">
        <button>
            Typetest
        </button>

        <button>
            Scoreboard
        </button>

        <button>
            Help
        </button>

        <button>
            Profile
        </button>
    </div>
    
</header>

<style>
    #header{padding: 0.5rem 0.5rem; margin-top: 0; 
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;
        border-bottom: 2px solid rgb(211, 211, 211); 
    }
    #header-div-left{display: flex; align-items: center;}
    #header-div-right{display: flex; font-size: 1.5rem; gap: 0.5rem 0.5rem;}
</style>