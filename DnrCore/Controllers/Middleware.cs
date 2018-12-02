using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;
using log4net.Config;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.Internal;
using Microsoft.Extensions.Logging;

namespace DnrCore.Controllers
{
  // You may need to install the Microsoft.AspNetCore.Http.Abstractions package into your project
  public class Middleware
  {
    private readonly RequestDelegate _next;
    static readonly log4net.ILog Log = log4net.LogManager.GetLogger(typeof(Startup));
    private IDictionary printable;
    public Middleware( RequestDelegate next)
    {
      log4net.Repository.ILoggerRepository logRepository = log4net.LogManager.GetRepository(Assembly.GetEntryAssembly());
      XmlConfigurator.Configure(logRepository, new FileInfo("log4net.config")); 

      printable = new Dictionary<string, string>();
      printable.Add("application/json", "application/json");
      printable.Add("text/xml", "text/xml");

      Log.DebugFormat("Initializing: {0}", next);
      _next = next;
    }

    public async Task Invoke(HttpContext httpContext)
    {
      LocalLogRequest(httpContext);
      if (httpContext.Request.Method.Equals("GET"))
      {
        var request = await LogRequest(httpContext.Request);


        //Copy a pointer to the original response body stream
        var originalBodyStream = httpContext.Response.Body;

        //Create a new memory stream...
        using (var responseBody = new MemoryStream())
        {
          //...and use that for the temporary response body
          httpContext.Response.Body = responseBody;

          //Continue down the Middleware pipeline, eventually returning to this class
          await _next(httpContext);

          //Format the response from the server
          var response = await LogResponse(httpContext.Response);

          //TODO: Save log to chosen datastore

          //Copy the contents of the new memory stream (which contains the response) to the original stream, which is then returned to the client.
          await responseBody.CopyToAsync(originalBodyStream);
        }
      } else {
        Log.DebugFormat("Passing {0} request along for {1}", httpContext.Request.Method, httpContext.Request.Path);
        await _next(httpContext);
      }
    }

    private void LocalLogRequest(HttpContext context)
    {
      IDictionary requestHeaders = new Dictionary<string, string>();
      HttpRequest request = context.Request;
      System.Net.IPAddress remoteIpAddress = context.Connection.RemoteIpAddress;
      int remotePort = context.Connection.RemotePort;
      System.Net.IPAddress localIpAddress = context.Connection.LocalIpAddress;
      int localPort = context.Connection.LocalPort;
      IEnumerator<KeyValuePair<string, Microsoft.Extensions.Primitives.StringValues>> el = request.Headers.GetEnumerator();
      StringBuilder stringBuilder = new StringBuilder("");
      while (el.MoveNext())
      {
        KeyValuePair<string, Microsoft.Extensions.Primitives.StringValues> kvp = el.Current;
        requestHeaders.Add(kvp.Key.ToString(), kvp.Value.ToString());
        stringBuilder.Append("{'" + kvp.Key.ToString() + "':'" + kvp.Value.ToString() + "'},");
      }

      string contentType = request.ContentType;
      long? contentLength = request.ContentLength;
      IRequestCookieCollection cookies = request.Cookies;
      string requestMethod = request.Method;
      PathString requestPath = request.Path;
      QueryString queryString = request.QueryString;

      // LogFormat: remoteip:localip:localport:method:querystring:contentType:contentLength:headers:body
      Log.DebugFormat("Request: {0}:{1}:{2}:{3}:{4}:{5}:{6}:[{7}]:{8}",
      remoteIpAddress, localIpAddress, localPort, requestMethod, queryString, contentType, contentLength, stringBuilder.ToString(), "body");
    }

    private async Task<string> LogRequest(HttpRequest request)
    {
      var body = request.Body;

      //This line allows us to set the reader for the request back at the beginning of its stream.
      request.EnableRewind();

      //We now need to read the request stream.  First, we create a new byte[] with the same length as the request stream...
      var buffer = new byte[Convert.ToInt32(request.ContentLength)];

      //...Then we copy the entire request stream into the new buffer.
      await request.Body.ReadAsync(buffer, 0, buffer.Length);

      //We convert the byte[] into a string using UTF8 encoding...
      var bodyAsText = Encoding.UTF8.GetString(buffer);

      //..and finally, assign the read body back to the request body, which is allowed because of EnableRewind()
      request.Body = body;
      return $"{request.Scheme} {request.Host}{request.Path} {request.QueryString} {bodyAsText}";
    }

    private async Task<string> LogResponse(HttpResponse response)
    {
      int statusCode = response.StatusCode;
      StringBuilder headers = new StringBuilder("");

      if (response.Headers.Count() > 0)
      {
        IEnumerator<KeyValuePair<string, Microsoft.Extensions.Primitives.StringValues>> el = response.Headers.GetEnumerator();
        // Log.DebugFormat("\theaders: [");
        while (el.MoveNext())
        {
          KeyValuePair<string, Microsoft.Extensions.Primitives.StringValues> kvp = el.Current;
          //Log.DebugFormat("\t\t'{0}': '{1}',", kvp.Key, kvp.Value);
          headers.Append("{'" + kvp.Key.ToString() + "':'" + kvp.Value.ToString() + "'},");
        }
        // Log.DebugFormat("\t],");
      }

      //We need to read the response stream from the beginning...
      response.Body.Seek(0, SeekOrigin.Begin);
      //...and copy it into a string
        
      string text = await new StreamReader(response.Body).ReadToEndAsync();
      //We need to reset the reader for the response so that the client can read it.
      response.Body.Seek(0, SeekOrigin.Begin);

      string contentType = response.ContentType;
      string body = "masked";
      if (response.ContentType != null && isPrintable(response.ContentType))
      {
        body = text;
      //  Log.DebugFormat("\t'text': {0}", text);
      //  Log.DebugFormat("\t'content-type': {0}", response.ContentType);
      }
      //Log.DebugFormat(";");
      Log.DebugFormat("{0}:{1}:{2}:{3}", statusCode, headers.ToString(), contentType, body);
      //Return the string for the response, including the status code (e.g. 200, 404, 401, etc.)
      return $"{response.StatusCode}: {text}";
    }

    private bool isPrintable(string contentType)
    {
      if (contentType != null)
      {
        IDictionaryEnumerator
              s = printable.GetEnumerator();
        while (s.MoveNext())
        {
          if (contentType.ToLower().Contains(s.Value.ToString()))
          {
            return true;
          }
        }
      }
      return false;
    }
  }

  // Extension method used to add the middleware to the HTTP request pipeline.
  public static class MiddlewareExtensions
  {
    public static IApplicationBuilder UseMiddlewareClassTemplate(this IApplicationBuilder builder)
    {
      return builder.UseMiddleware<Middleware>();
    }
  }

}
