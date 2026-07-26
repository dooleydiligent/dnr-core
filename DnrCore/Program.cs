using CoreWCF;
using CoreWCF.Configuration;
using System.ServiceModel.Channels;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using CalculatorNameSpace;

var builder = WebApplication.CreateBuilder(args);

// CoreWCF services
builder.Services.AddServiceModelServices();
builder.Services.AddSingleton<ICalculatorService, CalculatorService>();

// Controllers for potential future API
builder.Services.AddControllers();

// SPA static files
builder.Services.AddSpaStaticFiles(configuration =>
{
    configuration.RootPath = "wwwroot/ClientApp";
});

var app = builder.Build();

app.UseStaticFiles();
app.UseSpaStaticFiles();
app.UseRouting();

app.UseServiceModel(builder =>
{
    builder.AddService<CalculatorService>();
    builder.AddServiceEndpoint<CalculatorService, ICalculatorService>(
        new BasicHttpBinding(),
        "/CalculatorService.svc");
});

// SPA middleware
app.UseSpa(spa =>
{
    spa.Options.SourcePath = "ClientApp";
    if (app.Environment.IsDevelopment())
    {
        // During development, proxy to Vite dev server
        spa.UseProxyToSpaDevelopmentServer("http://localhost:5173");
    }
});

app.Run();