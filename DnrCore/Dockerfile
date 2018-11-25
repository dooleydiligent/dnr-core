# We are using Debian 8 - jessie in node:6
# See here for instructions: https://docs.microsoft.com/en-us/dotnet/core/linux-prerequisites?tabs=netcore21
# and here: https://www.microsoft.com/net/download/linux-package-manager/debian8/runtime-2.1.2
FROM node:6
MAINTAINER Lane Holcombe "lane.holcombe@mindtree.com"
RUN mkdir /server
WORKDIR /server
RUN echo DOTNET_CLI_TELEMETRY_OPTOUT=true>>/root/.bashrc
#RUN npm config set registry http://172.17.0.1:8081/repository/NPM/
ENV ASPNETCORE_URLS=http://+:5000
ENV NOTVISIBLE "in users profile"
#RUN echo 'Acquire::http:Proxy \{ "http://172.17.0.1:3142" \};' >>/etc/apt/apt.conf
RUN wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.asc.gpg
RUN mv microsoft.asc.gpg /etc/apt/trusted.gpg.d/
RUN wget -q https://packages.microsoft.com/config/debian/8/prod.list
RUN cat prod.list | sed -e 's/https/http/g' > /etc/apt/sources.list.d/microsoft-prod.list
##RUN mv prod.list /etc/apt/sources.list.d/microsoft-prod.list
##sudo chown root:root /etc/apt/trusted.gpg.d/microsoft.asc.gpg
##sudo chown root:root /etc/apt/sources.list.d/microsoft-prod.list
RUN apt-get update
RUN apt-get install -y aspnetcore-runtime-2.1 dotnet-sdk-2.1 openssh-server
RUN wget -q http://dev.joeandlane.com/DnrCore.tgz && tar -xzf DnrCore.tgz
#ADD DnrCore.tgz /server/
RUN ls -al /server/
RUN mkdir /var/run/sshd
RUN echo 'root:screencast' | chpasswd
RUN sed -i 's/PermitRootLogin prohibit-password/PermitRootLogin yes/' /etc/ssh/sshd_config
# SSH login fix. Otherwise user is kicked off after login
RUN sed 's@session\s*required\s*pam_loginuid.so@session optional pam_loginuid.so@g' -i /etc/pam.d/sshd
RUN echo "export VISIBLE=now" >> /etc/profile
#RUN /usr/bin/dotnet build DnrCore.csproj
EXPOSE 22 5000
#CMD ["/usr/sbin/sshd", "-D"]
RUN /usr/bin/dotnet build DnrCore.csproj
CMD ["/usr/bin/dotnet", "run", "/server/DnrCore/DnrCore.csproj"]
#RUN ls -al /root/
