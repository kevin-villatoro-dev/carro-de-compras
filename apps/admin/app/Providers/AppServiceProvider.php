<?php

namespace App\Providers;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Blade::directive('currency', function (string $expression) {
            return "<?php echo 'Q' . number_format((float) ({$expression}), 2, '.', ','); ?>";
        });
    }
}
