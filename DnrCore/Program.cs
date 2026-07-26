using CoreWCF;
using CoreWCF.Configuration;
using System.ServiceModel.Channels;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using CalculatorNameSpace;

var builder = WebApplication.CreateBuilder(args);

// Add CoreWCF services and transports
builder.Services.AddServiceModelServices();

// Register Calculator service
builder.Services.AddSingleton<ICalculatorService, CalculatorService>();

// Controllers (optional for SPA)
builder.Services.AddControllers();

// SPA static files configuration
builder.Services.AddSpaStaticFiles(configuration => { configuration.RootPath = "wwwroot/ClientApp"; });

var app = builder.Build();

app.UseStaticFiles();
app.UseSpaStaticFiles();
app.UseRouting();

// Map CoreWCF endpoints
app.UseServiceModel(builder =>
{
    builder.AddService<CalculatorService>();
    builder.AddServiceEndpoint<CalculatorService, ICalculatorService>(
        new BasicHttpBinding(),
        "/CalculatorService.svc");
});

// SPA fallback
app.MapFallbackToFile("ClientApp/index.html");

app.Run();