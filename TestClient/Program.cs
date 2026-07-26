using System;
using System.ServiceModel;

namespace TestClient
{
    class Program
    {
        static void Main(string[] args)
        {
            var binding = new BasicHttpBinding();
            var endpoint = new EndpointAddress("http://localhost:80/CalculatorService.svc");
            var factory = new ChannelFactory<ICalculatorService>(binding, endpoint);
            var client = factory.CreateChannel();

            Console.WriteLine($"Add(5, 3) = {client.Add(5, 3)}");
            Console.WriteLine($"Subtract(10, 4) = {client.Subtract(10, 4)}");

            ((IClientChannel)client).Close();
            factory.Close();
        }
    }

    [ServiceContract]
    public interface ICalculatorService
    {
        [OperationContract] double Add(double x, double y);
        [OperationContract] double Subtract(double x, double y);
    }
}
