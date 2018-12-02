using System;
using System.IO;
using System.Reflection;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SpaServices.ReactDevelopmentServer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

using CalculatorNameSpace;
using System.ServiceModel;
using Microsoft.Extensions.DependencyInjection.Extensions;
using DnrCore.Controllers;
using Microsoft.Extensions.Logging;
using System.ServiceModel.Dispatcher;
using SoapCore;
using log4net;
using log4net.Config;

namespace DnrCore
{
  public class Startup
  {
    static readonly log4net.ILog Log = log4net.LogManager.GetLogger(typeof(Startup));
    public Startup(IConfiguration configuration)
    {
      log4net.Repository.ILoggerRepository logRepository = log4net.LogManager.GetRepository(Assembly.GetEntryAssembly());
      XmlConfigurator.Configure(logRepository, new FileInfo("log4net.config")); Configuration = configuration;
    }
    public IConfiguration Configuration { get; }

    // This method gets called by the runtime. Use this method to add services to the container.
    public void ConfigureServices(IServiceCollection services)
    {
      System.Console.WriteLine("\nConfigureServices\n");
      /*
      ILoggerFactory loggerFactory = services.BuildServiceProvider().GetService<ILoggerFactory>();
      loggerFactory.AddLog4Net();
      loggerFactory.AddDebug();
      Log = loggerFactory.CreateLogger(typeof(Startup));
      loggerFactory.AddLog4Net("Level.Debug");
      Log4NetLogger l = new Log4NetLogger();
      */
      System.Console.WriteLine("Debug: {0}", Log.IsDebugEnabled);
      System.Console.WriteLine("Info: {0}", Log.IsInfoEnabled);
      System.Console.WriteLine("Warn: {0}", Log.IsWarnEnabled);
      System.Console.WriteLine("Error: {0}", Log.IsErrorEnabled);
      System.Console.WriteLine("Fatal: {0}", Log.IsFatalEnabled);

      System.Console.WriteLine("Log is {0}", Log);

      Log.Debug("D: ConfigureServices");
      Log.Error("E: ConfigureServices");
      Log.Info("I: ConfigureServices");
      Log.Warn("W: ConfigureServices");
      Log.Fatal("F: ConfigureServices");

      services.TryAddSingleton<CalculatorService>();

      services.AddMvc().SetCompatibilityVersion(CompatibilityVersion.Version_2_1);
      // In production, the React files will be served from this directory
      services.AddSpaStaticFiles(configuration =>
      {
        configuration.RootPath = "ClientApp/build";
      });
    }

    // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
    public void Configure(IApplicationBuilder app, IHostingEnvironment env)
    {
      System.Console.WriteLine("\nStartup.Configure()\n");
      // loggerFactory.AddLog4Net();
      // loggerFactory.AddDebug();
      // Log = loggerFactory.CreateLogger(typeof(Startup));
      Log.InfoFormat("Configure [ app: {0}, env: {1} ]", app, env);

      app.UseMiddleware<Middleware>();

      if (env.IsDevelopment())
      {
        app.UseDeveloperExceptionPage();
      }
      else
      {
        app.UseExceptionHandler("/Error");
        app.UseHsts();
      }
      Log.Debug("Binding to CalculatorService");
      app.UseSoapEndpoint<CalculatorService>("/CalculatorService.svc", new BasicHttpBinding());

      app.UseHttpsRedirection();
      app.UseStaticFiles();
      app.UseSpaStaticFiles();

      app.UseMvc(routes =>
      {
        routes.MapRoute(
          name: "default",
          template: "{controller}/{action=Index}/{id?}");
      });

      app.UseSpa(spa =>
      {
        spa.Options.SourcePath = "ClientApp";

        if (env.IsDevelopment())
        {
          Log.Debug("Starting React Development Server.");
          spa.UseReactDevelopmentServer(npmScript: "start");
        }
      });
    }
  }
}
